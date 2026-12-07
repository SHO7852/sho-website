import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare(),
  site: 'https://sho-business-website.sahihaioye7852.workers.dev',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  experimental: { contentLayer: true },
});