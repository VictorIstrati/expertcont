import type { Locale } from "@expertcont/i18n";

type ActLocale = Locale | "uk";

interface LegalAct {
  docId: number;
  name: Record<Locale, string>;
}

export const LEGAL_ACTS = {
  "1163/1997": {
    docId: 157508,
    name: {
      ro: "Codul fiscal al Republicii Moldova nr. 1163/1997",
      ru: "Налоговый кодекс Республики Молдова № 1163/1997",
      en: "Tax Code of the Republic of Moldova no. 1163/1997",
    },
  },
  "1107/2002": {
    docId: 156940,
    name: {
      ro: "Codul civil al Republicii Moldova nr. 1107/2002",
      ru: "Гражданский кодекс Республики Молдова № 1107/2002",
      en: "Civil Code of the Republic of Moldova no. 1107/2002",
    },
  },
  "154/2003": {
    docId: 156681,
    name: {
      ro: "Codul muncii al Republicii Moldova nr. 154/2003",
      ru: "Трудовой кодекс Республики Молдова № 154/2003",
      en: "Labour Code of the Republic of Moldova no. 154/2003",
    },
  },
  "135/2007": {
    docId: 157087,
    name: {
      ro: "Legea nr. 135/2007 privind societățile cu răspundere limitată",
      ru: "Закон № 135/2007 об обществах с ограниченной ответственностью",
      en: "Law no. 135/2007 on limited liability companies",
    },
  },
  "287/2017": {
    docId: 154725,
    name: {
      ro: "Legea contabilității și raportării financiare nr. 287/2017",
      ru: "Закон о бухгалтерском учёте и финансовой отчётности № 287/2017",
      en: "Law no. 287/2017 on accounting and financial reporting",
    },
  },
  "62/2008": {
    docId: 156909,
    name: {
      ro: "Legea nr. 62/2008 privind reglementarea valutară",
      ru: "Закон № 62/2008 о валютном регулировании",
      en: "Law no. 62/2008 on foreign exchange regulation",
    },
  },
  "77/2016": {
    docId: 143443,
    name: {
      ro: "Legea nr. 77/2016 cu privire la parcurile pentru tehnologia informației",
      ru: "Закон № 77/2016 о парках информационных технологий",
      en: "Law no. 77/2016 on information technology parks",
    },
  },
  "845/1992": {
    docId: 155963,
    name: {
      ro: "Legea nr. 845/1992 cu privire la antreprenoriat și întreprinderi",
      ru: "Закон № 845/1992 о предпринимательстве и предприятиях",
      en: "Law no. 845/1992 on entrepreneurship and enterprises",
    },
  },
  "1540/1998": {
    docId: 147008,
    name: {
      ro: "Legea nr. 1540/1998 privind plata pentru poluarea mediului",
      ru: "Закон № 1540/1998 о плате за загрязнение окружающей среды",
      en: "Law no. 1540/1998 on payment for environmental pollution",
    },
  },
  "228/2025": {
    docId: 152593,
    name: {
      ro: "Legea nr. 228/2025 pentru modificarea unor acte normative (activitatea economică independentă)",
      ru: "Закон № 228/2025 о внесении изменений в некоторые нормативные акты (независимая экономическая деятельность)",
      en: "Law no. 228/2025 amending certain legal acts (independent economic activity)",
    },
  },
  "318/2025": {
    docId: 153700,
    name: {
      ro: "Legea nr. 318/2025 pentru modificarea unor acte normative (domeniul fiscal)",
      ru: "Закон № 318/2025 о внесении изменений в некоторые нормативные акты (налоговая сфера)",
      en: "Law no. 318/2025 amending certain legal acts (taxation)",
    },
  },
  "139/2025": {
    docId: 149259,
    name: {
      ro: "Legea nr. 139/2025 pentru modificarea unor acte normative (Codul fiscal)",
      ru: "Закон № 139/2025 о внесении изменений в некоторые нормативные акты (Налоговый кодекс)",
      en: "Law no. 139/2025 amending certain legal acts (Tax Code)",
    },
  },
  "229/2023": {
    docId: 140031,
    name: {
      ro: "Legea nr. 229/2023 pentru modificarea unor acte normative (relațiile dintre asociați)",
      ru: "Закон № 229/2023 о внесении изменений в некоторые нормативные акты (отношения между участниками)",
      en: "Law no. 229/2023 amending certain legal acts (relations between shareholders)",
    },
  },
  "212/2023": {
    docId: 152578,
    name: {
      ro: "Legea nr. 212/2023 pentru modificarea unor acte normative (politica bugetar-fiscală)",
      ru: "Закон № 212/2023 о внесении изменений в некоторые нормативные акты (бюджетно-налоговая политика)",
      en: "Law no. 212/2023 amending certain legal acts (budget and tax policy)",
    },
  },
  "230/2022": {
    docId: 149374,
    name: {
      ro: "Legea nr. 230/2022 privind dreptul de autor și drepturile conexe",
      ru: "Закон № 230/2022 об авторском праве и смежных правах",
      en: "Law no. 230/2022 on copyright and related rights",
    },
  },
  "9/2026": {
    docId: 157540,
    name: {
      ro: "Legea nr. 9/2026 privind medierea și statutul mediatorului",
      ru: "Закон № 9/2026 о медиации и статусе медиатора",
      en: "Law no. 9/2026 on mediation and the status of mediators",
    },
  },
  "384/2023": {
    docId: 152656,
    name: {
      ro: "Legea nr. 384/2023 privind protecția secretelor comerciale",
      ru: "Закон № 384/2023 о защите коммерческой тайны",
      en: "Law no. 384/2023 on the protection of trade secrets",
    },
  },
} satisfies Record<string, LegalAct>;

export type LegalActKey = keyof typeof LEGAL_ACTS;

export const LEGAL_ACT_KEYS = Object.keys(LEGAL_ACTS) as [LegalActKey, ...LegalActKey[]];

export interface LegalSource {
  name: string;
  url: string;
}

export function legalSources(
  keys: readonly LegalActKey[] | undefined,
  locale: ActLocale,
): LegalSource[] {
  if (!keys) return [];
  const nameLocale: Locale = locale === "uk" ? "ru" : locale;
  const lang = locale === "ru" || locale === "uk" ? "ru" : "ro";
  return keys.map((key) => {
    const act = LEGAL_ACTS[key];
    return {
      name: act.name[nameLocale],
      url: `https://www.legis.md/cautare/getResults?doc_id=${act.docId}&lang=${lang}`,
    };
  });
}
