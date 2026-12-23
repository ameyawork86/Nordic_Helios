import type { Metadata } from "next";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/hero";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { Container, Section } from "@/components/ui";
import { postById, postHref } from "@/lib/content/insights";
import { stories } from "@/lib/content/references";
import { prototypeLabel, type Locale } from "@/lib/i18n";
import { anchors, pages, languageAlternates } from "@/lib/routes";

/*
 * Reference list page (PRD 6.3.2, wireframe 7.3). H1, a two-sentence
 * intro, five anonymised demo cards (6.3.5, 6.3.6) and a Spruce CTA band.
 * Redesign 17 Dec 2026 (Proposed, after https://thoughtbot.com/case-studies,
 * checked 17 Dec 2026): the first story as a wide feature card, the rest in
 * two columns, and the industries the stories cover beside the H1.
 * No filters with five cards. Cards link to the heliossolutions.co home
 * page in the prototype (2.4 rule 5).
 */

const copy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    h1: string;
    intro: string;
    ctaTitle: string;
    ctaText: string;
    cta: string;
    /** Aside over the industry chips (Proposed, redesign). */
    industriesTitle: string;
  }
> = {
  en: {
    metaTitle: "References | Nordic Helios",
    description:
      "Work delivered by Helios teams for companies in health, manufacturing, data and logistics. Full stories live on heliossolutions.co.",
    h1: "References",
    intro:
      "Each story is told in full once, on heliossolutions.co. Here you see a short Nordic Helios summary, and clients stay unnamed until they agree.",
    ctaTitle: "Ready to build your team?",
    ctaText: "Tell us which roles you need and when you want to start.",
    cta: "Build your team",
    industriesTitle: "Industries in these stories",
  },
  fi: {
    metaTitle: "Referenssit | Nordic Helios",
    description:
      "Helios-tiimien toteuttamia töitä terveydenhuollossa, teollisuudessa, datassa ja logistiikassa. Koko tarinat ovat sivustolla heliossolutions.co.",
    h1: "Referenssit",
    intro:
      "Jokainen tarina kerrotaan kokonaisuudessaan kerran, sivustolla heliossolutions.co. Täällä näet lyhyen Nordic Helios -yhteenvedon, eikä asiakkaita nimetä ilman lupaa.",
    ctaTitle: "Valmis kokoamaan tiimisi?",
    ctaText: "Kerro, mitä rooleja tarvitset ja milloin haluat aloittaa.",
    cta: "Kokoa tiimisi",
    // Draft [FI review].
    industriesTitle: "Toimialat näissä tarinoissa",
  },
  sv: {
    metaTitle: "Referenser | Nordic Helios",
    description: "Arbete levererat av Helios-team för företag inom vård, tillverkning, data och logistik. Hela berättelserna finns på heliossolutions.co.",
    h1: "Referenser",
    intro: "Varje berättelse finns i sin helhet på heliossolutions.co. Här ser du en kort sammanfattning från Nordic Helios, och kunder namnges inte utan godkännande.",
    ctaTitle: "Redo att bygga ditt team?",
    ctaText: "Berätta vilka roller du behöver och när du vill starta.",
    cta: "Bygg ditt team",
    industriesTitle: "Branscher i berättelserna",
  },
  nb: {
    metaTitle: "Referanser | Nordic Helios",
    description: "Arbeid levert av Helios-team for bedrifter innen helse, industri, data og logistikk. Hele historiene finnes på heliossolutions.co.",
    h1: "Referanser",
    intro: "Hver historie finnes i sin helhet på heliossolutions.co. Her ser du et kort sammendrag fra Nordic Helios, og kunder navngis ikke uten samtykke.",
    ctaTitle: "Klar til å bygge teamet ditt?",
    ctaText: "Fortell oss hvilke roller du trenger og når du vil starte.",
    cta: "Bygg teamet ditt",
    industriesTitle: "Bransjer i historiene",
  },
  da: {
    metaTitle: "Referencer | Nordic Helios",
    description: "Arbejde leveret af Helios-teams til virksomheder inden for sundhed, produktion, data og logistik. De fulde historier findes på heliossolutions.co.",
    h1: "Referencer",
    intro: "Hver historie fortælles i sin helhed på heliossolutions.co. Her ser du et kort resumé fra Nordic Helios, og kunder nævnes ikke uden samtykke.",
    ctaTitle: "Klar til at bygge dit team?",
    ctaText: "Fortæl os, hvilke roller du har brug for, og hvornår du vil starte.",
    cta: "Byg dit team",
    industriesTitle: "Brancher i historierne",
  },
};

export function referencesMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${prototypeLabel[locale]})` },
    description: c.description,
    alternates: { canonical: pages.references[locale], languages: languageAlternates("references") },
  };
}

export function ReferencesPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [first, ...rest] = stories;
  const related = (story: (typeof stories)[number]) => {
    const post = story.relatedPost ? postById(story.relatedPost) : undefined;
    return post ? { href: postHref(post, locale), title: post.title[locale] } : undefined;
  };
  const industries = Array.from(new Set(stories.map((s) => s.industry[locale])));
  return (
    <>
      <PageHero
        title={c.h1}
        intro={c.intro}
        aside={
          <div className="rounded-feature border border-input/20 bg-surface/80 p-24 lg:p-32">
            <p className="text-ui text-ink">{c.industriesTitle}</p>
            <ul className="mt-16 flex flex-wrap gap-8">
              {industries.map((industry) => (
                <li
                  key={industry}
                  className="rounded-pill border border-input/35 px-12 py-4 text-ui font-medium text-ink"
                >
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <Section ground="paper" aria-label={c.h1} spacing="none" className="pb-96 lg:pb-[8rem]">
        <Container>
          <ul className="grid gap-24 lg:grid-cols-2 lg:gap-x-24 lg:gap-y-32">
            <li className="row-span-2 grid grid-rows-subgrid gap-y-12 lg:col-span-2">
              <ReferenceCard
                story={first}
                locale={locale}
                headingLevel="h2"
                feature
                priority
                related={related(first)}
              />
            </li>
            {rest.map((story) => (
              <li
                key={story.id}
                data-reveal=""
                className="row-span-2 grid grid-rows-subgrid gap-y-12"
              >
                <ReferenceCard
                  story={story}
                  locale={locale}
                  headingLevel="h2"
                  related={related(story)}
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <CtaBand
        id="references-cta"
        title={c.ctaTitle}
        text={c.ctaText}
        action={{ label: c.cta, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}
