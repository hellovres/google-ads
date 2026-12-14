import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  HeadObjectCommand,
  ListObjectsV2Command,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

const root = process.cwd();
const publicRoot = path.join(root, 'public');
const manifestPath = path.join(root, 'src', 'data', 'r2-assets.generated.json');
const args = new Set(process.argv.slice(2));
const dryRun = args.has('--dry-run');
const verifyOnly = args.has('--verify-only');
const concurrency = Math.max(1, Math.min(16, Number(process.env.R2_UPLOAD_CONCURRENCY || 6)));
const uploadableExtensions = new Set([
  '.avif',
  '.gif',
  '.geojson',
  '.jpeg',
  '.jpg',
  '.json',
  '.pdf',
  '.png',
  '.svg',
  '.webp',
]);

for (const envFile of ['.env.r2.local', '.env.local']) {
  try {
    process.loadEnvFile(path.join(root, envFile));
  } catch {
    // The file is optional.
  }
}

const rootsArg = [...args].find((argument) => argument.startsWith('--roots='));
const roots = (rootsArg?.slice('--roots='.length)
  ?? process.env.R2_ASSET_ROOTS
  ?? 'images')
  .split(',')
  .map((value) => value.trim().replace(/^\/+|\/+$/g, ''))
  .filter(Boolean);

const requiredEnvironment = [
  'R2_ENDPOINT',
  'R2_BUCKET',
  'R2_ACCESS_KEY_ID',
  'R2_SECRET_ACCESS_KEY',
];
const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]);
if (missingEnvironment.length > 0) {
  throw new Error(`Missing R2 environment variable(s): ${missingEnvironment.join(', ')}`);
}

const client = new S3Client({
  region: 'auto',
  endpoint: process.env.R2_ENDPOINT,
  forcePathStyle: true,
  maxAttempts: 5,
  requestChecksumCalculation: 'WHEN_REQUIRED',
  responseChecksumValidation: 'WHEN_REQUIRED',
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const toPosix = (value) => value.split(path.sep).join('/');
const formatBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};

const contentTypeFor = (extension) => ({
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.geojson': 'application/geo+json; charset=utf-8',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
})[extension] ?? 'application/octet-stream';

const cacheControlFor = (extension) => {
  if (['.avif', '.gif', '.jpeg', '.jpg', '.png', '.svg', '.webp'].includes(extension)) {
    return 'public, max-age=604800';
  }
  if (extension === '.pdf') return 'public, max-age=86400';
  return 'public, max-age=3600';
};

const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await walk(fullPath));
    } else {
      files.push(fullPath);
    }
  }

  return files;
};

const hashFile = async (file) => {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
};

const readManifest = async () => {
  try {
    const parsed = JSON.parse(await readFile(manifestPath, 'utf8'));
    return {
      generatedAt: parsed.generatedAt ?? null,
      bucket: parsed.bucket ?? process.env.R2_BUCKET,
      prefixes: Array.isArray(parsed.prefixes) ? parsed.prefixes : roots,
      assets: parsed.assets && typeof parsed.assets === 'object' ? parsed.assets : {},
    };
  } catch {
    return {
      generatedAt: null,
      bucket: process.env.R2_BUCKET,
      prefixes: roots,
      assets: {},
    };
  }
};

const listRemoteObjects = async (prefix) => {
  const objects = new Map();
  let continuationToken;

  do {
    const result = await client.send(new ListObjectsV2Command({
      Bucket: process.env.R2_BUCKET,
      Prefix: prefix,
      ContinuationToken: continuationToken,
    }));

    for (const object of result.Contents ?? []) {
      if (!object.Key) continue;
      objects.set(object.Key, object);
    }
    continuationToken = result.IsTruncated ? result.NextContinuationToken : undefined;
  } while (continuationToken);

  return objects;
};

const runPool = async (items, worker) => {
  let nextIndex = 0;
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      await worker(items[index], index);
    }
  });
  await Promise.all(workers);
};

const localFiles = [];
for (const assetRoot of roots) {
  const absoluteRoot = path.join(publicRoot, assetRoot);
  const files = await walk(absoluteRoot);

  for (const file of files) {
    const extension = path.extname(file).toLowerCase();
    if (!uploadableExtensions.has(extension)) continue;

    const key = toPosix(path.relative(publicRoot, file));
    const fileStat = await stat(file);
    localFiles.push({
      file,
      key,
      bytes: fileStat.size,
      extension,
      contentType: contentTypeFor(extension),
      cacheControl: cacheControlFor(extension),
    });
  }
}

if (localFiles.length === 0) {
  throw new Error(`No uploadable assets found under public/${roots.join(', public/')}`);
}

const manifest = await readManifest();
const remoteObjects = new Map();
for (const prefix of roots) {
  const objects = await listRemoteObjects(`${prefix}/`);
  for (const [key, object] of objects) remoteObjects.set(key, object);
}

for (const asset of localFiles) {
  asset.sha256 = await hashFile(asset.file);
  asset.prior = manifest.assets[asset.key] ?? null;
  asset.remote = remoteObjects.get(asset.key) ?? null;
}

if (verifyOnly) {
  const failures = [];
  let checked = 0;

  await runPool(localFiles, async (asset) => {
    try {
      const result = await client.send(new HeadObjectCommand({
        Bucket: process.env.R2_BUCKET,
        Key: asset.key,
      }));
      const remoteHash = result.Metadata?.sha256 ?? '';
      if (Number(result.ContentLength) !== asset.bytes || remoteHash !== asset.sha256) {
        failures.push({
          key: asset.key,
          expectedBytes: asset.bytes,
          actualBytes: Number(result.ContentLength),
          expectedSha256: asset.sha256,
          actualSha256: remoteHash,
        });
      }
    } catch (error) {
      failures.push({ key: asset.key, error: error.message });
    }

    checked += 1;
    if (checked % 100 === 0 || checked === localFiles.length) {
      console.log(`Verified ${checked}/${localFiles.length} object(s)...`);
    }
  });

  console.log(JSON.stringify({
    bucket: process.env.R2_BUCKET,
    checked,
    failures: failures.length,
    failureSamples: failures.slice(0, 10),
  }, null, 2));

  if (failures.length > 0) process.exitCode = 1;
  process.exit();
}

const uploads = localFiles.filter((asset) =>
  !asset.remote
  || Number(asset.remote.Size) !== asset.bytes
  || asset.prior?.sha256 !== asset.sha256,
);
const unchanged = localFiles.length - uploads.length;
const uploadBytes = uploads.reduce((total, asset) => total + asset.bytes, 0);

console.log(JSON.stringify({
  bucket: process.env.R2_BUCKET,
  roots,
  dryRun,
  localObjects: localFiles.length,
  remoteObjects: remoteObjects.size,
  unchanged,
  toUpload: uploads.length,
  bytesToUpload: uploadBytes,
  bytesToUploadLabel: formatBytes(uploadBytes),
}, null, 2));

if (dryRun) process.exit();

let uploaded = 0;
await runPool(uploads, async (asset) => {
  await client.send(new PutObjectCommand({
    Bucket: process.env.R2_BUCKET,
    Key: asset.key,
    Body: createReadStream(asset.file),
    ContentType: asset.contentType,
    CacheControl: asset.cacheControl,
    Metadata: { sha256: asset.sha256 },
  }));

  const previous = manifest.assets[asset.key] ?? {};
  manifest.assets[asset.key] = {
    bytes: asset.bytes,
    contentType: asset.contentType,
    cacheControl: asset.cacheControl,
    sha256: asset.sha256,
    uploadedAt: new Date().toISOString(),
    previousUploadedAt: previous.uploadedAt ?? null,
  };
  uploaded += 1;

  if (uploaded % 25 === 0 || uploaded === uploads.length) {
    console.log(`Uploaded ${uploaded}/${uploads.length} object(s)...`);
  }
});

manifest.generatedAt = new Date().toISOString();
manifest.bucket = process.env.R2_BUCKET;
manifest.prefixes = roots;
manifest.assets = Object.fromEntries(
  Object.entries(manifest.assets).sort(([left], [right]) => left.localeCompare(right)),
);

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({
  uploaded,
  manifest: toPosix(path.relative(root, manifestPath)),
}, null, 2));
