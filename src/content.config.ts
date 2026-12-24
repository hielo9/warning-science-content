import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.string().default('Everyday Science'),
    tags: z.array(z.string()).default([]),
    quote: z
      .object({
        text: z.string(),
        author: z.string(),
      })
      .optional(),
    preview: z
      .object({
        src: z.string(),
        poster: z.string().optional(),
        alt: z.string(),
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

const archive = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/archive' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    categories: z.array(z.string()).default(['Classic Archive']),
    tags: z.array(z.string()).default([]),
    comments: z
      .array(
        z.object({
          author: z.string(),
          date: z.coerce.date(),
          body: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { posts, archive };
