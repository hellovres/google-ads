import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const root = process.cwd();
const publicRoot = path.join(root, 'public');
const distRoot = path.join(root, 'dist');
const registryPath = path.join(root, 'src', 'data', 'images.generated.json');
const markdownPath = path.join(root, 'docs', 'image-asset-inventory.md');
const csvPath = path.join(root, 'docs', 'image-asset-inventory.csv');
const imageExtensions = new Set(['.avif', '.bmp', '.gif', '.ico', '.jpeg', '.jpg', '.png', '.svg', '.tif', '.tiff', '.webp']);
const imagePattern = /(?:https?:\/\/[^"'\s,<>)]+|\/[^"'\s,<>)]+)\.(?:avif|bmp|gif|ico|jpe?g|png|svg|tiff?|webp)(?:\?[^"'\s,<>)]*)?/gi;
const categoryOrder = [
  'Home, Maps & Shared',
  'Attractions & Places',
  'Culture & Heritage',
  'Food & Culture',
  'First-time Guides',
  'Practical Travel',
  'Guides & Articles',
];

const execFileAsync = promisify(execFile);
const toPosix = (value) => value.split(path.sep).join('/');
const unique = (values) => [...new Set(values.filter(Boolean))];
const parseNullList = (buffer) =>
  buffer
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
    .map((value) => toPosix(value));

const gitPaths = async (args) => {
  const { stdout } = await execFileAsync('git', args, {
    cwd: root,
    encoding: 'buffer',
    maxBuffer: 32 * 1024 * 1024,
  });
  return parseNullList(stdout);
};

const trackedPaths = new Set(await gitPaths(['ls-files', '-z', '--cached']));
const untrackedPaths = new Set(await gitPaths(['ls-files', '-z', '--others', '--exclude-standard']));
const candidatePaths = [...new Set([...trackedPaths, ...untrackedPaths])]
  .filter((file) => !file.startsWith('docs/evidence/'))
  .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
  .sort((a, b) => a.localeCompare(b));

const registry = JSON.parse(await readFile(registryPath, 'utf8'));
const registryById = new Map();
const registryByWebPath = new Map();
const duplicateRegistryIds = new Set();

for (const asset of registry.assets) {
  if (registryById.has(asset.id)) duplicateRegistryIds.add(asset.id);
  registryById.set(asset.id, asset);

  for (const webPath of unique([asset.file, ...(asset.variants ?? [])])) {
    if (!webPath.startsWith('/') || webPath.startsWith('//')) continue;
    if (!registryByWebPath.has(webPath)) registryByWebPath.set(webPath, []);
    registryByWebPath.get(webPath).push(asset);
  }
}

const webPathFor = (relativePath) => {
  if (!relativePath.startsWith('public/')) return '';
  return `/${relativePath.slice('public/'.length)}`;
};

const webPathToRelative = new Map();
for (const relativePath of candidatePaths) {
  const webPath = webPathFor(relativePath);
  if (webPath) webPathToRelative.set(webPath, relativePath);
}

async function walk(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return [];
  }

  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}

const routeForHtml = (file) => {
  const relative = toPosix(path.relative(distRoot, file));
  if (relative === 'index.html') return '/';
  if (relative.endsWith('/index.html')) return `/${relative.slice(0, -'index.html'.length)}`;
  return `/${relative}`;
};

const usageByWebPath = new Map();
const remoteImageReferences = new Map();
const distFiles = await walk(distRoot);

for (const file of distFiles.filter((entry) => entry.endsWith('.html'))) {
  const route = routeForHtml(file);
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(imagePattern)) {
    const raw = match[0];
    const parsed = new URL(raw, 'https://chongqingfieldguide.com');
    if (!imageExtensions.has(path.posix.extname(parsed.pathname).toLowerCase())) continue;
    if (!usageByWebPath.has(parsed.pathname)) usageByWebPath.set(parsed.pathname, new Set());
    usageByWebPath.get(parsed.pathname).add(route);

    if (/^https?:/i.test(raw) && parsed.hostname !== 'chongqingfieldguide.com') {
      if (!remoteImageReferences.has(parsed.href)) remoteImageReferences.set(parsed.href, new Set());
      remoteImageReferences.get(parsed.href).add(route);
    }
  }
}

for (const file of distFiles.filter((entry) => entry.endsWith('.css'))) {
  const css = await readFile(file, 'utf8');
  const source = `CSS:${toPosix(path.relative(distRoot, file))}`;
  for (const match of css.matchAll(imagePattern)) {
    const parsed = new URL(match[0], 'https://chongqingfieldguide.com');
    if (!imageExtensions.has(path.posix.extname(parsed.pathname).toLowerCase())) continue;
    if (!usageByWebPath.has(parsed.pathname)) usageByWebPath.set(parsed.pathname, new Set());
    usageByWebPath.get(parsed.pathname).add(source);
  }
}

const hashFile = async (file) => {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return hash.digest('hex');
};

const variantSuffix = /-(?:\d{2,4}(?:x\d{2,4})?|full|thumb)(?=\.)/i;
const productionUsage = (routes) => [...routes].filter((route) => route !== '/image-credits/').sort();

const rows = [];
const metadataErrors = [];

for (const relativePath of candidatePaths) {
  const absolutePath = path.join(root, relativePath);
  const webPath = webPathFor(relativePath);
  const registryMatches = webPath ? registryByWebPath.get(webPath) ?? [] : [];
  const asset = registryMatches[0] ?? null;
  let fileStat;

  try {
    fileStat = await stat(absolutePath);
  } catch (error) {
    metadataErrors.push({ path: relativePath, reason: `stat failed: ${error.message}` });
    continue;
  }

  let metadata = {};
  try {
    metadata = await sharp(absolutePath).metadata();
  } catch (error) {
    metadataErrors.push({ path: relativePath, reason: `metadata failed: ${error.message}` });
  }

  const hash = await hashFile(absolutePath);
  const directUsage = usageByWebPath.get(webPath) ?? new Set();
  const directProduction = productionUsage(directUsage);
  const logicalProduction = productionUsage(asset?.usedOn ?? []);
  const matchesCredits = directUsage.has('/image-credits/');
  const role = !asset
    ? 'unregistered'
    : asset.file === webPath
      ? 'primary'
      : variantSuffix.test(path.posix.basename(webPath))
        ? 'responsive_variant'
        : 'alternate';
  const usageState = directProduction.length
    ? 'served'
    : logicalProduction.length
      ? 'source_or_unserved_variant'
      : matchesCredits
        ? 'credits_only'
        : 'unreferenced';

  rows.push({
    path: relativePath,
    webPath,
    tracked: trackedPaths.has(relativePath),
    format: (metadata.format ?? path.extname(relativePath).slice(1)).toLowerCase(),
    width: metadata.width ?? '',
    height: metadata.height ?? '',
    aspectRatio: metadata.width && metadata.height ? (metadata.width / metadata.height).toFixed(4) : '',
    bytes: fileStat.size,
    sha256: hash,
    registryMatches: registryMatches.length,
    logicalAssetId: asset?.id ?? '',
    assetTitle: asset?.title ?? '',
    category: asset?.category ?? 'Unregistered',
    reviewStatus: asset?.reviewStatus ?? 'unregistered',
    role,
    sourceType: asset?.sourceType ?? '',
    sourceUrl: asset?.sourceUrl ?? '',
    creator: asset?.creator ?? '',
    licenseName: asset?.licenseName ?? '',
    licenseUrl: asset?.licenseUrl ?? '',
    commercialUseVerified: asset?.commercialUseVerified ?? false,
    modificationAllowed: asset?.modificationAllowed ?? false,
    attributionRequired: asset?.attributionRequired ?? false,
    shareAlike: asset?.shareAlike ?? false,
    acquiredAt: asset?.acquiredAt ?? '',
    proofPath: asset?.proofPath ?? '',
    contentAccuracy: asset?.contentAccuracy ?? '',
    directProductionPages: directProduction,
    productionPages: unique(directProduction).sort().join('; '),
    logicalProductionPages: unique(logicalProduction).sort().join('; '),
    usageState,
  });
}

const rowsByAssetId = new Map();
for (const row of rows) {
  if (!row.logicalAssetId) continue;
  if (!rowsByAssetId.has(row.logicalAssetId)) rowsByAssetId.set(row.logicalAssetId, []);
  rowsByAssetId.get(row.logicalAssetId).push(row);
}

const productionPagesByAssetId = new Map();
for (const asset of registry.assets) {
  const files = rowsByAssetId.get(asset.id) ?? [];
  const scannedPages = files.flatMap((file) => file.directProductionPages);
  const pages = unique([...productionUsage(asset.usedOn ?? []), ...scannedPages]).sort();
  productionPagesByAssetId.set(asset.id, pages);

  for (const file of files) {
    file.logicalProductionPages = pages.join('; ');
    file.usageState = file.directProductionPages.length
      ? 'served'
      : pages.length
        ? 'source_or_unserved_variant'
        : file.usageState === 'credits_only'
          ? 'credits_only'
          : 'unreferenced';
  }
}

const logicalAssets = registry.assets.map((asset) => {
  const files = rowsByAssetId.get(asset.id) ?? [];
  const registeredLocalPaths = unique([asset.file, ...(asset.variants ?? [])])
    .filter((webPath) => webPath.startsWith('/') && !webPath.startsWith('//'));
  const missingRegisteredFiles = registeredLocalPaths.filter((webPath) => !webPathToRelative.has(webPath));
  const pages = productionPagesByAssetId.get(asset.id) ?? [];
  const primary = files.find((file) => file.role === 'primary') ?? files[0] ?? null;

  return {
    ...asset,
    physicalFileCount: files.length,
    physicalBytes: files.reduce((total, file) => total + file.bytes, 0),
    formats: unique(files.map((file) => file.format)).sort().join(', '),
    primaryPath: primary?.path ?? '',
    primaryWidth: primary?.width ?? '',
    primaryHeight: primary?.height ?? '',
    productionPages: pages,
    productionPageCount: pages.length,
    missingRegisteredFiles,
    duplicateRegistryMatch: (asset.variants ?? []).length > 0 && files.length === 0,
  };
});

const unregisteredFiles = rows.filter((row) => row.registryMatches === 0);
const multiplyRegisteredFiles = rows.filter((row) => row.registryMatches > 1);
const missingRegistryFiles = logicalAssets.flatMap((asset) =>
  asset.missingRegisteredFiles.map((webPath) => ({ id: asset.id, webPath })),
);
const productionUnreferenced = logicalAssets
  .filter((asset) => asset.productionPageCount === 0)
  .sort((a, b) => a.category.localeCompare(b.category) || a.id.localeCompare(b.id));

const hashGroups = new Map();
for (const row of rows) {
  if (!row.sha256 || row.bytes === 0) continue;
  if (!hashGroups.has(row.sha256)) hashGroups.set(row.sha256, []);
  hashGroups.get(row.sha256).push(row);
}
const duplicateGroups = [...hashGroups.entries()]
  .map(([hash, files]) => ({
    hash,
    files: files.sort((a, b) => a.path.localeCompare(b.path)),
    bytes: files[0].bytes,
    wastedBytes: files[0].bytes * (files.length - 1),
  }))
  .filter((group) => group.files.length > 1)
  .sort((a, b) => b.wastedBytes - a.wastedBytes || a.files[0].path.localeCompare(b.files[0].path));

const groupBy = (items, key) => {
  const groups = new Map();
  for (const item of items) {
    const value = typeof key === 'function' ? key(item) : item[key];
    if (!groups.has(value)) groups.set(value, []);
    groups.get(value).push(item);
  }
  return groups;
};

const formatStats = [...groupBy(rows, (row) => path.extname(row.path).toLowerCase())]
  .map(([format, files]) => ({
    format,
    files: files.length,
    bytes: files.reduce((total, file) => total + file.bytes, 0),
  }))
  .sort((a, b) => b.bytes - a.bytes);

const directoryStats = [...groupBy(rows, (row) => {
  const parts = row.path.split('/');
  if (parts[0] !== 'public' || parts[1] !== 'images') return parts.slice(0, 2).join('/');
  return parts.slice(0, Math.min(4, parts.length - 1)).join('/');
})]
  .map(([directory, files]) => ({
    directory,
    files: files.length,
    bytes: files.reduce((total, file) => total + file.bytes, 0),
  }))
  .sort((a, b) => b.bytes - a.bytes);

const reviewStats = ['approved', 'pending', 'unknown', 'rejected', 'unregistered']
  .map((status) => {
    const files = rows.filter((row) => row.reviewStatus === status);
    return {
      status,
      logicalAssets: logicalAssets.filter((asset) => asset.reviewStatus === status).length,
      files: files.length,
      bytes: files.reduce((total, file) => total + file.bytes, 0),
    };
  });

const categoryStats = categoryOrder.map((category) => {
  const assets = logicalAssets.filter((asset) => asset.category === category);
  const files = rows.filter((row) => row.category === category);
  return {
    category,
    assets: assets.length,
    files: files.length,
    bytes: files.reduce((total, file) => total + file.bytes, 0),
    approved: assets.filter((asset) => asset.reviewStatus === 'approved').length,
    pending: assets.filter((asset) => asset.reviewStatus === 'pending').length,
    unknown: assets.filter((asset) => asset.reviewStatus === 'unknown').length,
    rejected: assets.filter((asset) => asset.reviewStatus === 'rejected').length,
    productionReferenced: assets.filter((asset) => asset.productionPageCount > 0).length,
  };
});

const licenseStats = [...groupBy(logicalAssets, (asset) => asset.licenseName || 'Not documented')]
  .map(([license, assets]) => ({
    license,
    assets: assets.length,
    files: assets.reduce((total, asset) => total + asset.physicalFileCount, 0),
    bytes: assets.reduce((total, asset) => total + asset.physicalBytes, 0),
  }))
  .sort((a, b) => b.assets - a.assets || a.license.localeCompare(b.license));

const totalBytes = rows.reduce((total, file) => total + file.bytes, 0);
const totalDuplicateWaste = duplicateGroups.reduce((total, group) => total + group.wastedBytes, 0);
const latestDistMtime = distFiles.length
  ? Math.max(...await Promise.all(distFiles.map(async (file) => (await stat(file)).mtimeMs)))
  : 0;

const fmtBytes = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const md = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const code = (value) => value ? `\`${md(value).replace(/`/g, '\\`')}\`` : '';

const csvEscape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
const csvHeaders = [
  'path',
  'web_path',
  'tracked',
  'format',
  'width',
  'height',
  'aspect_ratio',
  'bytes',
  'sha256',
  'registry_matches',
  'logical_asset_id',
  'asset_title',
  'category',
  'review_status',
  'role',
  'source_type',
  'source_url',
  'creator',
  'license_name',
  'license_url',
  'commercial_use_verified',
  'modification_allowed',
  'attribution_required',
  'share_alike',
  'acquired_at',
  'proof_path',
  'content_accuracy',
  'direct_production_pages',
  'logical_production_pages',
  'usage_state',
];
const csvRows = rows.map((row) => [
  row.path,
  row.webPath,
  row.tracked,
  row.format,
  row.width,
  row.height,
  row.aspectRatio,
  row.bytes,
  row.sha256,
  row.registryMatches,
  row.logicalAssetId,
  row.assetTitle,
  row.category,
  row.reviewStatus,
  row.role,
  row.sourceType,
  row.sourceUrl,
  row.creator,
  row.licenseName,
  row.licenseUrl,
  row.commercialUseVerified,
  row.modificationAllowed,
  row.attributionRequired,
  row.shareAlike,
  row.acquiredAt,
  row.proofPath,
  row.contentAccuracy,
  row.productionPages,
  row.logicalProductionPages,
  row.usageState,
]);
const csv = [csvHeaders, ...csvRows].map((values) => values.map(csvEscape).join(',')).join('\n') + '\n';

const largestFiles = [...rows].sort((a, b) => b.bytes - a.bytes).slice(0, 30);
const generatedAt = new Date().toISOString();
const markdown = `# Image Asset Inventory

Generated: ${generatedAt}

This inventory is generated from the files present in the project working tree, the unified image registry and the current production build. It is a file-level inventory: every physical image file is listed in the companion CSV, while the tables below also provide a logical-asset view.

## Scope

- Included: tracked and untracked image files returned by Git, excluding ignored files.
- Included formats: ${[...imageExtensions].sort().join(', ')}.
- Excluded: \`node_modules/\`, \`dist/\`, \`.git/\`, \`.tmp/\` and other ignored dependency, build or temporary files.
- Image files discovered: ${rows.length}.
- Logical image assets in registry: ${registry.assets.length}.
- Total physical image payload: ${fmtBytes(totalBytes)}.
- Current build usage scan: ${distFiles.length ? 'available' : 'not available'}${latestDistMtime ? `; latest dist mtime ${new Date(latestDistMtime).toISOString()}` : ''}.

## Coverage Summary

| Metric | Value |
| --- | ---: |
| Physical files | ${rows.length} |
| Logical assets | ${registry.assets.length} |
| Files with a registry match | ${rows.length - unregisteredFiles.length} |
| Unregistered physical files | ${unregisteredFiles.length} |
| Files matching multiple logical assets | ${multiplyRegisteredFiles.length} |
| Missing registered local files | ${missingRegistryFiles.length} |
| Logical assets referenced in production | ${logicalAssets.filter((asset) => asset.productionPageCount > 0).length} |
| Logical assets not referenced in production | ${productionUnreferenced.length} |
| Exact duplicate content groups | ${duplicateGroups.length} |
| Redundant duplicate files | ${duplicateGroups.reduce((total, group) => total + group.files.length - 1, 0)} |
| Redundant duplicate payload | ${fmtBytes(totalDuplicateWaste)} |
| Metadata read failures | ${metadataErrors.length} |
| Remote image references in built HTML | ${remoteImageReferences.size} |

## Physical Formats

| Format | Files | Payload |
| --- | ---: | ---: |
${formatStats.map((item) => `| ${item.format || '(none)'} | ${item.files} | ${fmtBytes(item.bytes)} |`).join('\n')}

## Directory Distribution

| Directory | Files | Payload |
| --- | ---: | ---: |
${directoryStats.map((item) => `| ${code(item.directory)} | ${item.files} | ${fmtBytes(item.bytes)} |`).join('\n')}

## Logical Assets By Category

| Category | Assets | Files | Payload | Approved | Pending | Unknown | Rejected | Production referenced |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${categoryStats.map((item) =>
  `| ${md(item.category)} | ${item.assets} | ${item.files} | ${fmtBytes(item.bytes)} | ${item.approved} | ${item.pending} | ${item.unknown} | ${item.rejected} | ${item.productionReferenced} |`,
).join('\n')}

## Review Status

| Status | Logical assets | Physical files | Payload |
| --- | ---: | ---: | ---: |
${reviewStats.map((item) => `| ${item.status} | ${item.logicalAssets} | ${item.files} | ${fmtBytes(item.bytes)} |`).join('\n')}

## Usage State Definitions

- \`served\`: the physical file path is directly referenced by at least one production route or stylesheet.
- \`source_or_unserved_variant\`: the individual file is not directly referenced, but another file in the same logical asset is used in production.
- \`credits_only\`: the logical asset is not used in production and is referenced only by \`/image-credits/\`.
- \`unreferenced\`: no production or image-credits reference was found in the current build.

## License Distribution

| License | Logical assets | Physical files | Payload |
| --- | ---: | ---: | ---: |
${licenseStats.map((item) => `| ${md(item.license)} | ${item.assets} | ${item.files} | ${fmtBytes(item.bytes)} |`).join('\n')}

## Largest Physical Files

| File | Dimensions | Payload | Logical asset | Status |
| --- | --- | ---: | --- | --- |
${largestFiles.map((file) =>
  `| ${code(file.path)} | ${file.width && file.height ? `${file.width} x ${file.height}` : 'n/a'} | ${fmtBytes(file.bytes)} | ${code(file.logicalAssetId || 'unregistered')} | ${file.reviewStatus} |`,
).join('\n')}

## Duplicate Content

${duplicateGroups.length
  ? `| Files | Payload each | Redundant payload | Paths |
| ---: | ---: | ---: | --- |
${duplicateGroups.slice(0, 50).map((group) =>
  `| ${group.files.length} | ${fmtBytes(group.bytes)} | ${fmtBytes(group.wastedBytes)} | ${group.files.map((file) => code(file.path)).join('<br>')} |`,
).join('\n')}

${duplicateGroups.length > 50 ? `Only the 50 largest duplicate groups are shown here. The companion CSV retains every physical file and SHA-256 hash.` : ''}`
  : 'No exact duplicate image files were found.'}

## Production-Unreferenced Logical Assets

These assets are present in the registry and may still appear on \`/image-credits/\`, but no production page or stylesheet references them in the current build.

| ID | Category | Files | Payload | Status | License |
| --- | --- | ---: | ---: | --- | --- |
${productionUnreferenced.map((asset) =>
  `| ${code(asset.id)} | ${md(asset.category)} | ${asset.physicalFileCount} | ${fmtBytes(asset.physicalBytes)} | ${asset.reviewStatus} | ${md(asset.licenseName)} |`,
).join('\n')}

## Integrity Findings

- Unregistered physical files: ${unregisteredFiles.length}${unregisteredFiles.length ? `; ${unregisteredFiles.slice(0, 20).map((file) => code(file.path)).join(', ')}` : ''}.
- Files matched by more than one logical asset: ${multiplyRegisteredFiles.length}${multiplyRegisteredFiles.length ? `; ${multiplyRegisteredFiles.slice(0, 20).map((file) => code(file.path)).join(', ')}` : ''}.
- Registry records pointing to missing local files: ${missingRegistryFiles.length}${missingRegistryFiles.length ? `; ${missingRegistryFiles.slice(0, 20).map((item) => `${code(item.id)} -> ${code(item.webPath)}`).join(', ')}` : ''}.
- Duplicate logical asset IDs: ${duplicateRegistryIds.size}${duplicateRegistryIds.size ? `; ${[...duplicateRegistryIds].map(code).join(', ')}` : ''}.
- Unreadable image metadata: ${metadataErrors.length}${metadataErrors.length ? `; ${metadataErrors.slice(0, 20).map((item) => `${code(item.path)} (${md(item.reason)})`).join(', ')}` : ''}.
- Logical assets missing creator: ${logicalAssets.filter((asset) => !asset.creator || asset.creator === 'Not documented').length}.
- Logical assets missing source URL: ${logicalAssets.filter((asset) => !asset.sourceUrl).length}.
- Logical assets missing license: ${logicalAssets.filter((asset) => !asset.licenseName || asset.licenseName === 'Not documented').length}.

## Complete Logical Asset Index

| ID | Title | Category | Status | Files | Payload | Production pages | Primary file |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
${[...logicalAssets]
  .sort((a, b) =>
    categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category)
    || a.id.localeCompare(b.id),
  )
  .map((asset) =>
    `| ${code(asset.id)} | ${md(asset.title)} | ${md(asset.category)} | ${asset.reviewStatus} | ${asset.physicalFileCount} | ${fmtBytes(asset.physicalBytes)} | ${asset.productionPageCount} | ${code(asset.primaryPath)} |`,
  ).join('\n')}

## Reproduce

\`\`\`powershell
npm run build
npm run inventory:images
\`\`\`

The complete physical-file inventory is written to \`docs/image-asset-inventory.csv\`. It includes path, web path, dimensions, aspect ratio, bytes, SHA-256, logical asset, category, review status, source, creator, license, usage state and production pages for every image file.
`;

await mkdir(path.dirname(markdownPath), { recursive: true });
await writeFile(markdownPath, markdown, 'utf8');
await writeFile(csvPath, csv, 'utf8');

console.log(JSON.stringify({
  generatedAt,
  physicalFiles: rows.length,
  logicalAssets: logicalAssets.length,
  totalBytes,
  formats: Object.fromEntries(formatStats.map((item) => [item.format, item.files])),
  unregisteredFiles: unregisteredFiles.length,
  missingRegistryFiles: missingRegistryFiles.length,
  productionReferencedAssets: logicalAssets.filter((asset) => asset.productionPageCount > 0).length,
  productionUnreferencedAssets: productionUnreferenced.length,
  duplicateGroups: duplicateGroups.length,
  duplicateWasteBytes: totalDuplicateWaste,
  metadataErrors: metadataErrors.length,
  markdown: toPosix(path.relative(root, markdownPath)),
  csv: toPosix(path.relative(root, csvPath)),
}, null, 2));
