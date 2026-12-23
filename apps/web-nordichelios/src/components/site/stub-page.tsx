import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/hero";
import { english } from "@/lib/copy";
import { prototypeLabel, type Locale } from "@/lib/i18n";
import { languageAlternates, pages, type PageKey } from "@/lib/routes";

/*
 * Placeholder for a page that arrives in step 6, so no nav or footer link
 * is a 404. `titleLang` marks an English title on a Finnish page (PRD 8.5:
 * copy outside its tables stays English, marked lang="en").
 */

export function stubMetadata(page: PageKey, locale: Locale, title: string): Metadata {
  return {
    title: `${title} · Nordic Helios (${prototypeLabel[locale]})`,
    alternates: { canonical: pages[page][locale], languages: languageAlternates(page) },
  };
}

export function StubPage({
  locale,
  title,
  titleLang,
}: {
  locale: Locale;
  title: string;
  titleLang?: "en";
}) {
  return (
    <PageHero
      title={title}
      titleLang={titleLang}
      intro={<span lang={locale !== "en" ? "en" : undefined}>{english.stubBody}</span>}
      className="pb-96 lg:pb-[8rem]"
    />
  );
}
