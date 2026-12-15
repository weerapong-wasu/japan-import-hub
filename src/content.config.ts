import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['games', 'music', 'figures']),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroEmoji: z.string().default('🎌'),
    draft: z.boolean().default(false),
    // Product-level picks. Each item must already pass the product gate
    // (identity + stock checked on the CDJapan page). No prices here.
    picks: z
      .array(z.object({ title: z.string(), cdjapan: z.string(), note: z.string().optional() }))
      .optional(),
    picksCheckedOn: z.string().optional(),
  }),
});

export const collections = { articles };
