import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: 'https://sho-business-website.pages.dev',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  experimental: { contentLayer: true },
});