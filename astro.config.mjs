import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { defineCollection, glob } from 'astro:content';
import { z } from 'zod';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    source: z.string(),
    url: z.string().url(),
    tags: z.array(z.string()),
    summary: z.string(),
    llmProvider: z.string().optional(),
  }),
});

const collections = { news };

export default defineConfig({
  output: 'static',
  adapter: cloudflare(),
  site: 'https://sho-business-website.pages.dev',
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
  collections,
});