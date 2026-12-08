import { defineCollection, z } from "astro:content";
import { LEGAL_ACT_KEYS } from "../lib/legalActs";

const localeMap = z.object({
  ro: z.string(),
  ru: z.string(),
  en: z.string(),
});

const keyPointsMap = z.object({
  ro: z.array(z.string()).min(2),
  ru: z.array(z.string()).min(2),
  en: z.array(z.string()).min(2),
});

const baseMeta = z.object({
  id: z.string(),
  slugs: localeMap,
  titles: localeMap,
  summaries: localeMap,
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

/** Collections of MDX files; entry id is "<folder>/<index.locale>". */
const services = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    locale: z.enum(["ro", "ru", "en", "uk"]),
    /** The canonical id this MDX belongs to. */
    contentId: z.string(),
  }),
});

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    locale: z.enum(["ro", "ru", "en", "uk"]),
    contentId: z.string(),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
});

const guides = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    locale: z.enum(["ro", "ru", "en"]),
    contentId: z.string(),
    publishedAt: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
  }),
});

/** Per-entry meta (slugs map etc.). One meta JSON per content folder. */
const servicesMeta = defineCollection({
  type: "data",
  schema: baseMeta.extend({
    /** Omit this service from the home-page services grid (services index only). */
    hideFromHome: z.boolean().optional(),
  }),
});
const blogMeta = defineCollection({
  type: "data",
  schema: baseMeta.extend({
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    category: localeMap,
    readTime: z.number().int().positive(),
    featured: z.boolean().optional(),
    author: z.string().optional(),
    cover: z.string().optional(),
    keyPoints: keyPointsMap.optional(),
    legalSources: z.array(z.enum(LEGAL_ACT_KEYS)).optional(),
    uk: z
      .object({
        slug: z.string(),
        title: z.string(),
        summary: z.string(),
        category: z.string(),
        keyPoints: z.array(z.string()).min(2).optional(),
      })
      .optional(),
  }),
});
const guidesMeta = defineCollection({
  type: "data",
  schema: baseMeta.extend({
    publishedAt: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
    category: localeMap,
    readTime: z.number().int().positive(),
    featured: z.boolean().optional(),
    author: z.string().optional(),
    cover: z.string().optional(),
    keyPoints: keyPointsMap.optional(),
    legalSources: z.array(z.enum(LEGAL_ACT_KEYS)).optional(),
  }),
});
const pagesMeta = defineCollection({
  type: "data",
  schema: baseMeta,
});

export const collections = {
  services,
  blog,
  guides,
  "services-meta": servicesMeta,
  "blog-meta": blogMeta,
  "guides-meta": guidesMeta,
  "pages-meta": pagesMeta,
};
