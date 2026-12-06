import { execFileSync } from 'node:child_process';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const contentValidation = {
  name: 'content-validation',
  hooks: {
    'astro:config:setup': () => {
      execFileSync(process.execPath, ['scripts/validate-content.mjs'], { stdio: 'inherit' });
    },
  },
};

const site = process.env.PUBLIC_SITE_URL || 'https://chongqingfieldguide.com';

export default defineConfig({
  site,
  output: 'static',
  integrations: [contentValidation, sitemap()],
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