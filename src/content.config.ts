import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const tone = z.enum(['dark', 'accent', 'pop', 'surface', 'soft']);

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    order: z.number(),
    label: z.string(),
    title: z.string(),
    titleEm: z.string(),
    summary: z.string(),
    sub: z.string(),
    tags: z.string(),
    meta: z.array(z.object({ k: z.string(), v: z.string() })),
    diagram: z.array(
      z.object({
        label: z.string(),
        nodes: z.array(z.object({ t: z.string(), s: z.string(), tone })),
      }),
    ),
    caption: z.string(),
    steps: z.array(z.object({ t: z.string(), d: z.string() })),
    results: z.array(z.object({ v: z.string(), l: z.string() })),
    learned: z.string(),
  }),
});

export const collections = { caseStudies };
