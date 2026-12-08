import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One shape for case study and Lab project pages.
const page = z.object({
  title: z.string(),
  practice: z.string(),
  order: z.number().default(0),
  back: z.object({ label: z.string(), href: z.string() }),
  label: z.string(),
  question: z.string(),
  summary: z.string(),
  description: z.string().optional(),
  cardImage: z.any().optional(),
  hero: z.any(),
  blocks: z.array(z.any()),
});

export const collections = {
  caseStudies: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/case-studies' }),
    schema: page,
  }),
  lab: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/lab' }),
    schema: page,
  }),
  pages: defineCollection({
    loader: glob({ pattern: '*.yaml', base: './src/content/pages' }),
  }),
};
