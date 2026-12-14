import { execFileSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { createMediaUrlIntegration } from './scripts/rewrite-media-urls.mjs';

const contentValidation = {
  name: 'content-validation',
  hooks: {
    'astro:config:setup': () => {
      execFileSync(process.execPath, ['scripts/validate-content.mjs'], { stdio: 'inherit' });
    },
  },
};

const site = process.env.PUBLIC_SITE_URL || 'https://chongqingfieldguide.com';
const mediaBase =
  process.env.PUBLIC_MEDIA_BASE_URL === undefined
    ? 'https://assets.chongqingfieldguide.com'
    : process.env.PUBLIC_MEDIA_BASE_URL;

export default defineConfig({
  site,
  output: 'static',
  integrations: [
    contentValidation,
    sitemap(),
    createMediaUrlIntegration({ mediaBaseUrl: mediaBase, siteUrl: site }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
});
