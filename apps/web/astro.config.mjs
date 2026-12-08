import { defineConfig } from "astro/config";
import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeTableLabels from "./src/lib/rehypeTableLabels.mjs";

const SITE = "https://expertcont.md";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Section keys mirrored from @expertcont/i18n. Kept in sync manually because
// astro.config can't import workspace ESM that depends on Lingui macros.
const routeSegments = {
  solutions: { ro: "solutii", ru: "resheniya", en: "solutions" },
  services: { ro: "servicii", ru: "uslugi", en: "services" },
  industries: { ro: "domenii", ru: "otrasli", en: "industries" },
  tools: { ro: "instrumente", ru: "instrumenty", en: "tools" },
  pricing: { ro: "preturi", ru: "tseny", en: "pricing" },
  contact: { ro: "contact", ru: "kontakty", en: "contact" },
  faq: { ro: "intrebari-frecvente", ru: "voprosy", en: "faq" },
  reviews: { ro: "recenzii", ru: "otzyvy", en: "reviews" },
  blog: { ro: "blog", ru: "blog", en: "blog" },
  guides: { ro: "ghiduri", ru: "rukovodstva", en: "guides" },
  about: { ro: "despre-noi", ru: "o-nas", en: "about" },
  privacy: { ro: "confidentialitate", ru: "konfidentsialnost", en: "privacy" },
  dataProtection: { ro: "protectia-datelor", ru: "zashchita-dannykh", en: "data-protection" },
  terms: { ro: "termeni", ru: "usloviya", en: "terms" },
  cookies: { ro: "cookies", ru: "cookies", en: "cookies" },
  partners: { ro: "parteneri", ru: "partnery", en: "partners" },
  careers: { ro: "cariere", ru: "kariera", en: "careers" },
  sitemap: { ro: "harta-site", ru: "karta-sayta", en: "sitemap" },
};

const LOCALES = ["ro", "ru", "en"];

// Industry detail slugs, shared across locales. Mirrored from
// src/components/industry/industries.ts because that module pulls in
// @expertcont/i18n (Lingui macros) and can't be imported here.
const INDUSTRY_SLUGS = [
  "tech-saas",
  "e-commerce",
  "retail",
  "horeca",
  "constructii",
  "productie",
  "servicii-profesionale",
  "ong",
  "logistica-transport",
  "sanatate",
  "agricultura",
  "imobiliare",
];

// Live tool pages under /instrumente. Mirrored from
// src/components/tools/tools.ts for the same reason as INDUSTRY_SLUGS.
const TOOL_SLUGS = [
  { ro: "calculator-contabilitate", ru: "kalkulyator-bukhgalterii", en: "accounting-calculator" },
  { ro: "calculator-it-park", ru: "kalkulyator-it-park", en: "it-park-calculator" },
  { ro: "generator-facturi", ru: "generator-schetov", en: "invoice-generator" },
  { ro: "calculator-tva", ru: "kalkulyator-nds", en: "vat-calculator" },
  { ro: "calculator-salariu", ru: "kalkulyator-zarplaty", en: "salary-calculator" },
  { ro: "calculator-dividende", ru: "kalkulyator-dividendov", en: "dividend-calculator" },
  { ro: "calculator-penalitati", ru: "kalkulyator-peni", en: "late-payment-calculator" },
  { ro: "calculator-concediu", ru: "kalkulyator-otpusknykh", en: "leave-pay-calculator" },
];

function localePrefix(locale) {
  return locale === "ro" ? "" : `/${locale}`;
}

function loadMetaSlugs(dir) {
  const fullDir = resolve(__dirname, "src/content", dir);
  const map = {};
  for (const file of readdirSync(fullDir)) {
    if (!file.endsWith(".json")) continue;
    const data = JSON.parse(readFileSync(resolve(fullDir, file), "utf8"));
    map[data.id] = { slugs: data.slugs, updated: data.updated, ukSlug: data.uk?.slug };
  }
  return map;
}

const UA_SERVICE_PAGES = { ukrainians: "/ua/konsulski-posluhy" };

const contentSlugs = {
  services: loadMetaSlugs("services-meta"),
  blog: loadMetaSlugs("blog-meta"),
  guides: loadMetaSlugs("guides-meta"),
};

function buildAlternateIndex() {
  const index = new Map();

  function add(siblings, lastmod, extras = []) {
    const entry = { siblings, lastmod, extras };
    for (const locale of LOCALES) {
      index.set(siblings[locale], entry);
    }
    for (const extra of extras) {
      index.set(extra.path, entry);
    }
  }

  add({ ro: "/", ru: "/ru", en: "/en" });

  for (const section of Object.keys(routeSegments)) {
    const siblings = {};
    for (const locale of LOCALES) {
      siblings[locale] = `${localePrefix(locale)}/${routeSegments[section][locale]}`;
    }
    add(siblings);
  }

  for (const section of ["services", "blog", "guides"]) {
    for (const id of Object.keys(contentSlugs[section])) {
      const { slugs, updated, ukSlug } = contentSlugs[section][id];
      const siblings = {};
      for (const locale of LOCALES) {
        siblings[locale] =
          `${localePrefix(locale)}/${routeSegments[section][locale]}/${slugs[locale]}`;
      }
      const ukPath =
        section === "blog" && ukSlug
          ? `/ua/blog/${ukSlug}`
          : section === "services"
            ? UA_SERVICE_PAGES[id]
            : undefined;
      add(siblings, updated, ukPath ? [{ lang: "uk", path: ukPath }] : []);
    }
  }

  // Industry detail pages share one slug across locales; only the section
  // segment differs (domenii / otrasli / industries).
  for (const slug of INDUSTRY_SLUGS) {
    const siblings = {};
    for (const locale of LOCALES) {
      siblings[locale] = `${localePrefix(locale)}/${routeSegments.industries[locale]}/${slug}`;
    }
    add(siblings);
  }

  for (const slugs of TOOL_SLUGS) {
    const siblings = {};
    for (const locale of LOCALES) {
      siblings[locale] = `${localePrefix(locale)}/${routeSegments.tools[locale]}/${slugs[locale]}`;
    }
    add(siblings);
  }

  return index;
}

const alternateIndex = buildAlternateIndex();

function normalizePath(url) {
  try {
    const u = new URL(url);
    let p = u.pathname.replace(/\/$/, "");
    if (p === "") p = "/";
    return p;
  } catch {
    return url;
  }
}

export default defineConfig({
  site: SITE,
  trailingSlash: "never",
  build: { format: "file" },
  markdown: {
    rehypePlugins: [rehypeTableLabels],
  },
  integrations: [
    mdx(),
    react({
      babel: {
        plugins: ["@lingui/babel-plugin-lingui-macro"],
      },
    }),
    sitemap({
      serialize(item) {
        // Strip trailing slashes so <loc> matches our canonicals (Base.astro
        // uses path without trailing slash); the home canonical keeps its "/".
        const path = normalizePath(item.url);
        const url = path === "/" ? `${SITE}/` : item.url.replace(/\/$/, "");
        const match = alternateIndex.get(path);
        if (!match) return { ...item, url };
        const links = LOCALES.map((locale) => ({
          lang: locale,
          url: `${SITE}${match.siblings[locale]}`,
        }));
        for (const extra of match.extras ?? []) {
          links.push({ lang: extra.lang, url: `${SITE}${extra.path}` });
        }
        links.push({ lang: "x-default", url: `${SITE}${match.siblings.ro}` });
        return {
          ...item,
          url,
          links,
          ...(match.lastmod ? { lastmod: match.lastmod } : {}),
        };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
