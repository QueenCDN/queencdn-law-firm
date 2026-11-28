/**
 * Content collections: practice areas, cases, team and blog posts.
 * Every practice area and blog post gets its own generated page.
 */
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const practiceAreas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/practice-areas' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** Lucide icon name, rendered by the PracticeIcon component */
    icon: z.string(),
    /** One line for lists and cards */
    summary: z.string(),
    /** Meta description, 140–160 characters */
    seoDescription: z.string(),
    helpWith: z.array(z.string()),
    situations: z.array(z.object({ title: z.string(), text: z.string() })),
    process: z.array(z.object({ title: z.string(), text: z.string() })),
    pricing: z.object({
      format: z.string(),
      from: z.string(),
      note: z.string(),
    }),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    area: reference('practiceAreas'),
    client: z.string(),
    year: z.number(),
    duration: z.string(),
    situation: z.string(),
    action: z.string(),
    result: z.string(),
    /** Headline figure, e.g. "£2.4M" */
    figure: z.string(),
    figureLabel: z.string(),
    featured: z.boolean().default(false),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/team' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    order: z.number(),
    role: z.string(),
    areas: z.array(reference('practiceAreas')),
    languages: z.array(z.string()),
    education: z.array(z.string()),
    admitted: z.number(),
    /** Portrait in src/assets/team (Unsplash) */
    photo: image(),
    photoAlt: z.string(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: reference('team'),
    area: reference('practiceAreas'),
    readingTime: z.string(),
    kind: z.enum(['Guide', 'Legal update']),
  }),
});

export const collections = { practiceAreas, cases, team, blog };
