import { createHash } from 'node:crypto';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const manifestPath = path.join(root, 'src', 'data', 'image-batch-07.json');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
const widths = [480, 960, 1440];

const sha256 = async (file) =>
  createHash('sha256').update(await readFile(file)).digest('hex').toUpperCase();

const targetHeight = (width) => Math.round(width * 9 / 16);

const webpOptions = (width) => ({
  quality: width === 1440 ? 84 : width === 960 ? 82 : 80,
  smartSubsample: true,
});

const renderCityOfLights = async (source, width) => {
  const height = targetHeight(width);
  const background = await sharp(source)
    .rotate()
    .resize({ width, height, fit: 'cover', position: 'centre' })
    .blur(Math.max(6, Math.round(width / 60)))
    .modulate({ brightness: 0.38, saturation: 0.8 })
    .png()
    .toBuffer();
  const rawForeground = await sharp(source)
    .rotate()
    .resize({ height, fit: 'inside', withoutEnlargement: true })
    .png()
    .toBuffer();
  const metadata = await sharp(rawForeground).metadata();
  const feather = Math.max(6, Math.round(width * 0.025));
  const mask = Buffer.from(
    `<svg width="${metadata.width}" height="${metadata.height}">`
      + '<defs><linearGradient id="edge-fade" x1="0" y1="0" x2="1" y2="0">'
      + '<stop offset="0" stop-color="white" stop-opacity="0"/>'
      + `<stop offset="${feather / metadata.width}" stop-color="white" stop-opacity="1"/>`
      + `<stop offset="${1 - feather / metadata.width}" stop-color="white" stop-opacity="1"/>`
      + '<stop offset="1" stop-color="white" stop-opacity="0"/>'
      + '</linearGradient></defs>'
      + '<rect width="100%" height="100%" fill="url(#edge-fade)"/></svg>',
  );
  const foreground = await sharp(rawForeground)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  return sharp(background)
    .composite([{
      input: foreground,
      left: Math.round((width - metadata.width) / 2),
      top: 0,
    }])
    .webp(webpOptions(width))
    .toBuffer();
};

const renderCityInMotion = async (source, width, sourceHeight) => {
  const cropWidth = Math.round(sourceHeight * 16 / 9);
  const left = 520;
  return sharp(source)
    .extract({ left, top: 0, width: cropWidth, height: sourceHeight })
    .resize(width, targetHeight(width))
    .webp(webpOptions(width))
    .toBuffer();
};

const processed = [];

for (const asset of manifest.assets) {
  const sourcePath = path.join(root, asset.evidencePath);
  const sourceStat = await stat(sourcePath);
  const sourceMetadata = await sharp(sourcePath).metadata();
  const sourceHash = await sha256(sourcePath);

  if (sourceStat.size !== asset.sourceFileSizeBytes) {
    throw new Error(`Original file size differs for ${asset.id}`);
  }
  if (
    sourceMetadata.width !== asset.sourceWidth
    || sourceMetadata.height !== asset.sourceHeight
  ) {
    throw new Error(`Original dimensions differ for ${asset.id}`);
  }
  if (sourceHash !== asset.sourceSha256) {
    throw new Error(`Original SHA-256 differs for ${asset.id}`);
  }

  const outputBase = path.join(root, 'public', asset.fileBase.replace(/^\/+/, ''));
  await mkdir(path.dirname(outputBase), { recursive: true });

  for (const width of widths) {
    let buffer;
    if (asset.id === 'home-theme-city-of-lights') {
      buffer = await renderCityOfLights(sourcePath, width);
    } else if (asset.id === 'home-theme-city-in-motion') {
      buffer = await renderCityInMotion(sourcePath, width, asset.sourceHeight);
    } else {
      buffer = await sharp(sourcePath)
        .rotate()
        .resize({
          width,
          height: targetHeight(width),
          fit: 'cover',
          position: 'centre',
        })
        .webp(webpOptions(width))
        .toBuffer();
    }

    const outputPath = `${outputBase}-${width}.webp`;
    await sharp(buffer).toFile(outputPath);
    const outputStat = await stat(outputPath);
    processed.push({
      id: asset.id,
      width,
      height: targetHeight(width),
      bytes: outputStat.size,
      path: `/${path.relative(path.join(root, 'public'), outputPath).split(path.sep).join('/')}`,
    });
  }
}

console.log(JSON.stringify({ batch: manifest.batch, processed }, null, 2));
