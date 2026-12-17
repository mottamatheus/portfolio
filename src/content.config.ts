import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const features = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/features' }),
  schema: z.object({
    order: z.number().int().positive(),
    eyebrow: z.string(),
    titleLead: z.string(),
    titleItalic: z.string(),
    summary: z.string(),
    company: z.string(),
    period: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    demo: z.enum(['wizard', 'funnel']).optional(),
  }),
});

export const collections = { features };
