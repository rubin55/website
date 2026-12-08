// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://rubin55.org',
  trailingSlash: 'always',
  redirects: {
    '/blog': '/',
    '/blog/[id]': '/[id]',
  },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
