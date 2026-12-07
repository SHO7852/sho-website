import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: 'https://sho-business-website.pages.dev',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  experimental: { contentLayer: true },
  integrations: [tailwind()],
});