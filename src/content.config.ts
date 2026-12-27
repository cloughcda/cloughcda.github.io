import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['en', 'id']),
    translationKey: z.string(),
    slugId: z.string(),
    year: z.number(),
    description: z.string().max(160),
    readTimeMinutes: z.number(),
    tldr: z.array(z.string()).length(3),
    keyConcepts: z.array(z.string()).min(1),
    goodreadsUrl: z.string().url(),
    scholarUrl: z.string().url(),
    citationApa: z.string(),
    citationMla: z.string(),
    featured: z.boolean(),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['en', 'id']),
    translationKey: z.string(),
    slugId: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    readTimeMinutes: z.number(),
    category: z.enum(['Media', 'Corporate PR', 'Social Media', 'Politics']),
    sourceType: z.enum(['composite', 'sourced']).default('composite'),
    disclosureNote: z.string().optional(),
    sourceMeta: z
      .object({
        eventDate: z.string(),
        method: z.string(),
        sources: z
          .array(
            z.object({
              label: z.string(),
              outlet: z.string(),
              date: z.string(),
              url: z.string().url(),
            })
          )
          .min(1),
      })
      .optional(),
    tldr: z.array(z.string()).length(3),
    layerSummary: z.object({
      text: z.string(),
      discursive: z.string(),
      social: z.string(),
    }),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .min(3),
    featured: z.boolean(),
  }),
});

const glossary = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/glossary' }),
  schema: z.object({
    term: z.string(),
    lang: z.enum(['en', 'id']),
    translationKey: z.string(),
    slugId: z.string(),
    group: z.enum([
      'core-framework',
      'text-and-discourse',
      'power-and-society',
      'research-and-change',
    ]),
    featured: z.boolean().default(false),
    description: z.string().max(160),
    oneLiner: z.string(),
    everydayExample: z.string(),
    academicNote: z.string(),
    relatedTerms: z.array(z.string()),
  }),
});

export const collections = {
  books,
  caseStudies,
  glossary,
};
