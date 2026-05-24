import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    url: z.string().url(),
    description: z.string(),
    date: z.coerce.date(),
    tag: z.string().optional(),
  }),
});

export const collections = { projects };
