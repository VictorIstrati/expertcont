import { Accordion, SectionHeader } from "@expertcont/ui";
import type { AccordionItem } from "@expertcont/ui";
import type { Locale } from "@expertcont/i18n";

interface Props {
  items: AccordionItem[];
  locale: Locale;
}

const HEADINGS: Record<Locale, { eyebrow: string; title: string }> = {
  ro: {
    eyebrow: "Întrebări frecvente",
    title: "Tot ce trebuie să știi despre prețurile noastre",
  },
  ru: {
    eyebrow: "Частые вопросы",
    title: "Всё, что нужно знать о наших ценах",
  },
  en: {
    eyebrow: "Frequently asked questions",
    title: "Everything you need to know about our pricing",
  },
};

export function PricingFaq({ items, locale }: Props) {
  const heading = HEADINGS[locale];
  return (
    <section className="section">
      <div className="container-narrow">
        <SectionHeader
          align="center"
          eyebrow={heading.eyebrow}
          title={heading.title}
          maxWidth={640}
        />
        <Accordion items={items} />
      </div>
    </section>
  );
}
