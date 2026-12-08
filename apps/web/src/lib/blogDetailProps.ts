import { getCollection } from "astro:content";
import type { LegalActKey } from "./legalActs";
import { detailUrl, sectionUrl, type Locale, type ContentMeta } from "@expertcont/i18n";

export interface BlogMeta extends ContentMeta {
  publishedAt: string;
  category: { ro: string; ru: string; en: string };
  readTime: number;
  featured?: boolean;
  author?: string;
  cover?: string;
  keyPoints?: { ro: string[]; ru: string[]; en: string[] };
  legalSources?: LegalActKey[];
  uk?: { slug: string; title: string; summary: string; category: string; keyPoints?: string[] };
}

export function ukBlogPath(meta: BlogMeta): string | undefined {
  return meta.uk ? `/ua/blog/${meta.uk.slug}` : undefined;
}

interface DetailLabels {
  backToAll: string;
  readTimeLabel: string;
  updatedLabel: string;
  keyPointsTitle: string;
  legalSourcesTitle: string;
  tocLabel: string;
  similarLabel: string;
  continueReadingEyebrow: string;
  continueReadingTitle: string;
  inlineCtaTitle: string;
  inlineCtaSubtitle: string;
  inlineCtaButton: string;
}

const LABELS: Record<Locale, DetailLabels> = {
  ro: {
    backToAll: "← Toate articolele",
    readTimeLabel: "min citire",
    updatedLabel: "Actualizat",
    keyPointsTitle: "Pe scurt",
    legalSourcesTitle: "Surse legislative",
    tocLabel: "Cuprins",
    similarLabel: "Articole similare",
    continueReadingEyebrow: "Continuă lectura",
    continueReadingTitle: "Articole similare",
    inlineCtaTitle: "Vrei să afli mai multe? Hai să discutăm.",
    inlineCtaSubtitle:
      "Programează o consultație gratuită de 30 de minute cu un consultant fiscal ExpertCont.",
    inlineCtaButton: "Programează consultație",
  },
  ru: {
    backToAll: "← Все статьи",
    readTimeLabel: "мин чтения",
    updatedLabel: "Обновлено",
    keyPointsTitle: "Коротко",
    legalSourcesTitle: "Нормативные акты",
    tocLabel: "Содержание",
    similarLabel: "Похожие статьи",
    continueReadingEyebrow: "Продолжить чтение",
    continueReadingTitle: "Похожие статьи",
    inlineCtaTitle: "Хотите узнать больше? Давайте обсудим.",
    inlineCtaSubtitle:
      "Запишитесь на бесплатную 30-минутную консультацию с налоговым консультантом ExpertCont.",
    inlineCtaButton: "Записаться на консультацию",
  },
  en: {
    backToAll: "← All articles",
    readTimeLabel: "min read",
    updatedLabel: "Updated",
    keyPointsTitle: "Key takeaways",
    legalSourcesTitle: "Legal sources",
    tocLabel: "Contents",
    similarLabel: "Related articles",
    continueReadingEyebrow: "Continue reading",
    continueReadingTitle: "Related articles",
    inlineCtaTitle: "Want to know more? Let's talk.",
    inlineCtaSubtitle: "Book a free 30-minute consultation with an ExpertCont tax advisor.",
    inlineCtaButton: "Book a consultation",
  },
};

export interface RelatedPost {
  href: string;
  category: string;
  title: string;
  date: string;
  readTime: number;
  cover?: string;
}

export async function blogDetailProps(meta: BlogMeta, locale: Locale) {
  const all = await getCollection("blog-meta");
  const related: RelatedPost[] = all
    .filter((e) => e.data.id !== meta.id)
    .slice(0, 3)
    .map((e) => ({
      href: detailUrl("blog", e.data, locale),
      category: e.data.category[locale],
      title: e.data.titles[locale],
      date: e.data.publishedAt,
      readTime: e.data.readTime,
      cover: e.data.cover,
    }));

  return {
    labels: LABELS[locale],
    related,
    indexHref: sectionUrl("blog", locale),
    contactHref: sectionUrl("contact", locale),
  };
}
