import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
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

export const collections = { news };