import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// First tag of every entry.
const kind = z.enum(['note', 'post']);

// Tags an entry can have after the first tag.
const tag = z.enum([
  'scribble', 'command', 'howto', 'list', 'config', 'fix', 'idea', 'personal', 'secret',
  'development', 'operations', 'music', 'guest', 'dutch',
]);

const content = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content' }),
  schema: z.object({
    tags: z.tuple([kind], tag),
    title: z.string(),
    description: z.string(),
    created: z.coerce.date(),
    updated: z.coerce.date().optional(),
    toc: z.boolean().default(false),
  }),
});

export const collections = { content };
