import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rename } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';

const root = process.cwd();
const manifestPath = path.join(root, 'src', 'data', 'image-batch-06.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const execFileAsync = promisify(execFile);

const curlArgs = (args) => [
  '-4',
  '-L',
  '--silent',
  '--show-error',
  '--fail',
  '--retry',
  '4',
  '--retry-all-errors',
  '--retry-delay',
  '3',
  '--max-time',
  '600',
  '-A',
  'ChongqingFieldGuide/1.0 (image licensing batch 06)',
  ...args,
];

const downloadFile = async (url, outputPath) => {
  const partialPath = `${outputPath}.part`;
  await execFileAsync('curl.exe', curlArgs([
    '--continue-at',
    '-',
    '--output',
    partialPath,
    url,
  ]), {
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  });
  await rename(partialPath, outputPath);
};

const proxyUrlFor = (asset) => {
  const filename = asset.commonsTitle.replace(/^File:/, '').replaceAll(' ', '_');
  const encodedFilename = encodeURIComponent(filename);
  const upstream = `commons.wikimedia.org/wiki/Special:Redirect/file/${encodedFilename}%3Fwidth%3D1600`;
  return `https://wsrv.nl/?url=${upstream}&output=jpg`;
};

const processed = [];

for (const asset of manifest.assets) {
  const outputBase = path.join(root, 'public', asset.fileBase.replace(/^\/+/, ''));
  const originalPath = `${outputBase}.jpg`;
  await mkdir(path.dirname(outputBase), { recursive: true });

  if (!existsSync(originalPath)) {
    await downloadFile(proxyUrlFor(asset), originalPath);
  }

  const sourceMetadata = await sharp(originalPath).metadata();
  const sourceRatio = asset.sourceWidth / asset.sourceHeight;
  const downloadedRatio = sourceMetadata.width / sourceMetadata.height;
  if (Math.abs(sourceRatio - downloadedRatio) > 0.002) {
    throw new Error(
      `Downloaded aspect ratio differs for ${asset.id}: expected ${asset.sourceWidth}x${asset.sourceHeight}, `
      + `received ${sourceMetadata.width}x${sourceMetadata.height}`,
    );
  }

  const normalized = sharp(originalPath)
    .rotate()
    .resize({
      width: asset.targetWidth,
      withoutEnlargement: true,
    });
  const mediumWidth = Math.min(960, asset.targetWidth);
  const smallWidth = Math.min(480, mediumWidth);

  await Promise.all([
    normalized.clone().resize({ width: smallWidth }).webp({ quality: 80 }).toFile(`${outputBase}-480.webp`),
    normalized.clone().resize({ width: mediumWidth }).webp({ quality: 83 }).toFile(`${outputBase}-960.webp`),
    normalized.clone().resize({ width: mediumWidth }).jpeg({ quality: 84, mozjpeg: true }).toFile(`${outputBase}-960.jpg`),
    normalized.clone().webp({ quality: 85 }).toFile(`${outputBase}-full.webp`),
    ...(asset.targetWidth > 960
      ? [normalized.clone().webp({ quality: 85 }).toFile(`${outputBase}-1600.webp`)]
      : []),
  ]);

  const fullMetadata = await sharp(`${outputBase}-full.webp`).metadata();
  processed.push({
    id: asset.id,
    reviewStatus: asset.reviewStatus ?? 'approved',
    fileBase: asset.fileBase,
    sourceWidth: sourceMetadata.width,
    sourceHeight: sourceMetadata.height,
    outputWidth: fullMetadata.width,
    outputHeight: fullMetadata.height,
  });
}

console.log(JSON.stringify({ batch: manifest.batch, processed }, null, 2));
