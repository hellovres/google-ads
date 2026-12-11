import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const manifestPath = path.join(root, 'src', 'data', 'image-batch-02.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));

const curl = (args) =>
  execFileSync('curl.exe', [
    '-L',
    '--silent',
    '--show-error',
    '--fail',
    '--retry',
    '5',
    '--retry-all-errors',
    '--retry-delay',
    '2',
    '--max-time',
    '120',
    '-A',
    'ChongqingFieldGuide/1.0 (image licensing batch 02)',
    ...args,
  ], { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });

const escapeHtml = (value = '') =>
  value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const normalizeLicense = (value) => /^cc0(?:\s+1\.0)?$/i.test(value.trim()) ? 'CC0' : value.trim();

const params = new URLSearchParams({
  action: 'query',
  format: 'json',
  titles: manifest.assets.map((asset) => asset.commonsTitle).join('|'),
  prop: 'imageinfo',
  iiprop: 'url|size|extmetadata',
});
const response = JSON.parse(curl([`https://commons.wikimedia.org/w/api.php?${params}`]));
const pagesByTitle = new Map(
  Object.values(response.query?.pages ?? {}).map((page) => [page.title, page]),
);
const downloaded = [];

for (const asset of manifest.assets) {
  const page = pagesByTitle.get(asset.commonsTitle);
  const info = page?.imageinfo?.[0];
  if (!info) throw new Error(`Commons metadata missing for ${asset.commonsTitle}`);

  const metadata = info.extmetadata ?? {};
  const creator = escapeHtml(metadata.Artist?.value ?? '');
  const license = escapeHtml(metadata.LicenseShortName?.value ?? '');
  if (normalizeLicense(license) !== normalizeLicense(asset.licenseName)) {
    throw new Error(`License mismatch for ${asset.id}: expected ${asset.licenseName}, received ${license}`);
  }
  if (!creator.includes(asset.creator.split(' (')[0])) {
    throw new Error(`Creator mismatch for ${asset.id}: expected ${asset.creator}, received ${creator}`);
  }

  const outputBase = path.join(root, 'public', asset.fileBase.replace(/^\/+/, ''));
  const originalPath = `${outputBase}.jpg`;
  const outputDirectory = path.dirname(outputBase);
  await mkdir(outputDirectory, { recursive: true });
  if (existsSync(outputBase) && !existsSync(originalPath)) {
    await copyFile(outputBase, originalPath);
  }
  if (!existsSync(originalPath)) {
    curl(['--output', originalPath, info.url]);
  }

  const sourceMetadata = await sharp(originalPath).metadata();
  if (sourceMetadata.width !== info.width || sourceMetadata.height !== info.height) {
    throw new Error(`Downloaded dimensions differ from Commons metadata for ${asset.id}`);
  }

  const normalized = sharp(originalPath)
    .rotate()
    .resize(asset.width, asset.height, {
      fit: 'cover',
      position: asset.position || 'center',
    });
  const smallWidth = Math.round(asset.width * 0.3);
  const smallHeight = Math.round(asset.height * 0.3);
  const mediumWidth = Math.round(asset.width * 0.6);
  const mediumHeight = Math.round(asset.height * 0.6);

  await Promise.all([
    normalized.clone().resize(smallWidth, smallHeight).webp({ quality: 80 }).toFile(`${outputBase}-480.webp`),
    normalized.clone().resize(mediumWidth, mediumHeight).webp({ quality: 83 }).toFile(`${outputBase}-960.webp`),
    normalized.clone().webp({ quality: 85 }).toFile(`${outputBase}-1600.webp`),
    normalized.clone().webp({ quality: 85 }).toFile(`${outputBase}-full.webp`),
    normalized.clone().resize(mediumWidth, mediumHeight).jpeg({ quality: 84, mozjpeg: true }).toFile(`${outputBase}-960.jpg`),
  ]);

  downloaded.push({
    id: asset.id,
    originalFile: `${asset.fileBase}.jpg`,
    sourceWidth: sourceMetadata.width,
    sourceHeight: sourceMetadata.height,
    outputWidth: asset.width,
    outputHeight: asset.height,
    variants: 5,
  });
}

console.log(JSON.stringify({ batch: manifest.batch, downloaded }, null, 2));
