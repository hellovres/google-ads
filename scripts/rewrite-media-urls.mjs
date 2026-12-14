import { readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rewriteExtensions = new Set(['.css', '.html', '.js', '.json', '.txt', '.xml']);
const imageUrlPattern = /(https?:\/\/[^/"'\s<>]+)?\/images\//g;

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

const normalizeBaseUrl = (value) => {
  const normalized = String(value ?? '').trim().replace(/\/+$/, '');
  if (!normalized) return '';

  const parsed = new URL(normalized);
  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error(`PUBLIC_MEDIA_BASE_URL must use HTTP or HTTPS: ${normalized}`);
  }

  return normalized;
};

export const createMediaUrlIntegration = ({
  mediaBaseUrl,
  siteUrl,
}) => {
  const mediaBase = normalizeBaseUrl(mediaBaseUrl);
  const siteOrigin = new URL(siteUrl).origin;

  return {
    name: 'r2-media-urls',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        if (!mediaBase) {
          logger.info('R2 media URLs disabled; keeping site-local /images paths.');
          return;
        }

        const outputDirectory = fileURLToPath(dir);
        const outputFiles = (await walk(outputDirectory))
          .filter((file) => rewriteExtensions.has(path.extname(file).toLowerCase()));
        let rewrittenUrls = 0;
        let rewrittenFiles = 0;

        for (const file of outputFiles) {
          const original = await readFile(file, 'utf8');
          let fileRewriteCount = 0;
          const rewritten = original.replace(imageUrlPattern, (match, absoluteOrigin) => {
            if (absoluteOrigin && new URL(absoluteOrigin).origin !== siteOrigin) {
              return match;
            }

            fileRewriteCount += 1;
            return `${mediaBase}/images/`;
          });

          const remaining = [...rewritten.matchAll(imageUrlPattern)].filter((match) =>
            !match[1] || new URL(match[1]).origin === siteOrigin,
          );
          if (remaining.length > 0) {
            throw new Error(
              `R2 media rewrite left ${remaining.length} site-local image URL(s) in `
              + path.relative(outputDirectory, file),
            );
          }

          if (fileRewriteCount === 0) continue;
          await writeFile(file, rewritten, 'utf8');
          rewrittenFiles += 1;
          rewrittenUrls += fileRewriteCount;
        }

        const outputStat = await stat(outputDirectory);
        if (!outputStat.isDirectory()) {
          throw new Error(`Astro output directory is invalid: ${outputDirectory}`);
        }

        const copiedImagesDirectory = path.join(outputDirectory, 'images');
        try {
          const copiedImages = await stat(copiedImagesDirectory);
          if (!copiedImages.isDirectory()) {
            throw new Error('Expected the copied /images output to be a directory.');
          }
          await rm(copiedImagesDirectory, { recursive: true, force: true });
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
        }

        logger.info(
          `R2 media URLs applied to ${rewrittenUrls} reference(s) across ${rewrittenFiles} `
          + 'output file(s); removed copied /images assets from the deployment output.',
        );
      },
    },
  };
};
