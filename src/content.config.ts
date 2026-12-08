import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { articleLayoutIds } from './lib/article-layouts';

const phraseSchema = z.object({
  chinese: z.string(),
  pinyin: z.string(),
  meaning: z.string(),
});

const sourceSchema = z.object({
  label: z.string(),
  url: z.string().default(''),
  type: z.enum(['official', 'operator', 'field', 'secondary']),
  checkedAt: z.coerce.date(),
  note: z.string().default(''),
});

const factCheckSchema = z.object({
  fact: z.string(),
  value: z.string(),
  sourceUrl: z.string().default(''),
  checkedAt: z.coerce.date(),
  nextReview: z.coerce.date().optional(),
});

const nearbyPlaceSchema = z.object({
  name: z.string(),
  href: z.string().optional(),
  note: z.string().default(''),
});

const serviceNoticeSchema = z.object({
  label: z.string().default('Service update'),
  title: z.string(),
  message: z.string(),
  tone: z.enum(['info', 'warning']).default('warning'),
  checkedAt: z.coerce.date(),
  sourceLabel: z.string(),
  sourceUrl: z.string(),
});

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['guides', 'attractions', 'food', 'itineraries', 'practical']),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  readingTime: z.number().int().positive(),
  layout: z.enum(articleLayoutIds).default('auto'),
  heroImage: z.string(),
  heroAlt: z.string(),
  heroImageSrcSet: z.string().default(''),
  heroImageSizes: z.string().default(''),
  heroImageCredit: z.string().default(''),
  heroImageCreditUrl: z.string().default(''),
  heroCtaLabel: z.string().default(''),
  heroCtaHref: z.string().default(''),
  featured: z.boolean().default(false),
  visitVerdict: z.string().default(''),
  quickFacts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  phrases: z.array(phraseSchema).optional(),
  photoSpots: z.array(z.object({ name: z.string(), note: z.string() })).default([]),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
  keywords: z.array(z.string()).default([]),
  verificationStatus: z.enum(['verified', 'updated', 'needs-review']).default('updated'),
  verificationNote: z.string().default(''),
  serviceNotice: serviceNoticeSchema.optional(),
  lastVerified: z.coerce.date().optional(),
  reviewDue: z.coerce.date().optional(),
  sources: z.array(sourceSchema).default([]),
  factChecks: z.array(factCheckSchema).default([]),
  gettingThere: z.array(z.string()).default([]),
  visitDuration: z.string().default(''),
  bestTime: z.string().default(''),
  difficulty: z.string().default(''),
  combineNearby: z.array(nearbyPlaceSchema).default([]),
  commonMistakes: z.array(z.string()).default([]),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: articleSchema,
});

export const collections = { articles };

export type Article = z.infer<typeof articleSchema>;
export type Phrase = z.infer<typeof phraseSchema>;
