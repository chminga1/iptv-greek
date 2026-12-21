import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { clusterIds } from './data/pillars';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Internal only (see src/data/pillars.ts). Never shown to visitors. */
    cluster: z.enum(clusterIds),
    /**
     * Cover picture, shown on the article card and at the top of the article.
     * Root-relative path to a file in public/, e.g. '/images/blog/my-picture.webp'.
     * Without it, the card falls back to the plain navy panel.
     */
    cover: z.string().optional(),
    /** What the cover shows. Required whenever cover is set. */
    coverAlt: z.string().optional(),
    author: z.string().default('IPTV Greek Team'),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
