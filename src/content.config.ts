import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Tags an entry can have, posts also have "post" as the first tag.
const tag = z.enum([
  'scribble', 'command', 'howto', 'list', 'config', 'fix', 'idea', 'personal', 'secret',
]);

const content = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content' }),
  schema: z.object({
    tags: z.union([z.tuple([z.literal('post')], tag), z.array(tag)]),
    title: z.string(),
    description: z.string(),
    created: z.coerce.date(),
    updated: z.coerce.date().optional(),
    toc: z.boolean().default(false),
  }),
});

export const collections = { content };
