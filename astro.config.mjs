// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const env =
  /** @type {{ process?: { env?: Record<string, string | undefined> } }} */ (globalThis)
    .process?.env ?? {};

const siteUrl =
  env.SITE_URL ||
  env.CF_PAGES_URL ||
  'https://vijaykumar-portfolio.pages.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
