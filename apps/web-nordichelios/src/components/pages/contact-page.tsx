import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/hero";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Container, Section, TextLink } from "@/components/ui";
import { PartnerMap } from "@/components/site/partner-map";
import { english, frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Contact page (PRD 5.1, 6.4.5, 6.4.6; copy file section 4).
 *
 * - H1 and the direct answer (copy file 4.2).
 * - "Send us a message": the team-builder's contact variant. Intent is
 *   preset to general, so only "About you" and "Send" show (6.4.2a). The
 *   success state is inline with focus on its heading (Proposed, P-S16).
 * - "Contact details": the footer's [Demo] office blocks, group details as
 *   the default (D4, CLAUDE.md conflict 4), and a map link, not an
 *   embedded map (6.4.5: no third-party content before consent).
 * - "Prefer to build a team first?": the page's one Spruce band.
 *
 * Finnish strings are drafts from the copy file [FI review]. The office
 * blocks are English-only (copy.ts) and carry lang="en" on Finnish pages.
 */

const copy: Record<
  Locale,
  {
    metaTitle: string;
    description: string;
    h1: string;
    answer: string;
    formTitle: string;
    formIntro: string;
    message: string;
    detailsTitle: string;
    maps: string;
    /** "What happens next" (Proposed, redesign; after simform.com/contact). [Copy] */
    nextTitle: string;
    next: { title: string; text: string }[];
  }
> = {
  en: {
    metaTitle: "Contact Nordic Helios: talk about your software team",
    description:
      "Talk to Nordic Helios about a dedicated software team or tech consulting. Send the form or book a call, and we will get back to you.",
    h1: "Contact Nordic Helios",
    answer:
      "Contact Nordic Helios to talk about a dedicated software team or tech consulting for your company. Send the form or book a call, and we will get back to you. Nordic Helios is part of Helios Group. Until the Nordic office details are confirmed, the details below are the group's [Verify].",
    formTitle: "Send us a message",
    formIntro: "Share a few details and we will get back to you to arrange a call or a meeting.",
    message: "How can we help? (optional)",
    detailsTitle: "Contact details",
    maps: "Open in maps [Demo]",
    nextTitle: "What happens next",
    next: [
      { title: "You tell us what you need", text: "Send the form, or book a call." },
      {
        title: "We get back to you",
        text: "We arrange a call or a meeting to talk it through.",
      },
      {
        title: "We suggest a team",
        text: "If a dedicated team fits, we propose the roles and a start date.",
      },
    ],
  },
  fi: {
    metaTitle: "Ota yhteyttä Nordic Heliosiin | Ohjelmistotiimit",
    description:
      "Kerro meille ohjelmistotiimi- tai konsultointitarpeestasi. Lähetä lomake tai varaa puhelu, niin palaamme asiaan pian.",
    h1: "Ota yhteyttä Nordic Heliosiin",
    // Not in the copy file (it gives the EN direct answer only): draft [FI review].
    answer:
      "Ota yhteyttä Nordic Heliosiin, kun haluat keskustella omasta ohjelmistotiimistä tai teknologiakonsultoinnista. Lähetä lomake tai varaa puhelu, niin palaamme asiaan. Nordic Helios on osa Helios Groupia. Alla ovat konsernin yhteystiedot, kunnes Nordic-toimiston tiedot on vahvistettu [Verify].",
    formTitle: "Lähetä viesti",
    formIntro: "Kerro muutama tieto, niin sovimme kanssasi puhelun tai tapaamisen.",
    message: "Miten voimme auttaa? (vapaaehtoinen)",
    detailsTitle: "Yhteystiedot",
    maps: "Avaa kartalla [Demo]",
    // Drafts [FI review].
    nextTitle: "Mitä seuraavaksi tapahtuu",
    next: [
      { title: "Kerrot, mitä tarvitset", text: "Lähetä lomake tai varaa puhelu." },
      {
        title: "Otamme yhteyttä",
        text: "Sovimme puhelun tai tapaamisen, jossa käymme asian läpi.",
      },
      {
        title: "Ehdotamme tiimiä",
        text: "Jos oma tiimi sopii, ehdotamme roolit ja aloituspäivän.",
      },
    ],
  },
};

/*
 * [Demo] Map link. The Nordic office is unconfirmed (PRD names Tampere,
 * [Verify]), so this is a plain link to a city search. A link loads no
 * third-party content on this page.
 */
const MAP_HREF = "https://www.openstreetmap.org/search?query=Tampere";

export function contactMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${locale === "fi" ? "prototyyppi" : "prototype"})` },
    description: c.description,
    alternates: { languages: { en: pages.contact.en, fi: pages.contact.fi } },
  };
}

export function ContactPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const en = locale === "fi" ? "en" : undefined;
  return (
    <>
      <PageHero title={c.h1} intro={c.answer} />

      <Section ground="frost" spacing="none" className="py-64 lg:py-96">
        <Container className="grid gap-48 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-64">
          <section aria-labelledby="contact-form-title" className="min-w-0">
            <h2 id="contact-form-title" className="text-section text-ink-brand">
              {c.formTitle}
            </h2>
            <p className="mt-16 mb-32 max-w-measure text-lead text-ink-secondary">{c.formIntro}</p>
            <TeamBuilder locale={locale} variant="contact" messageLabel={c.message} />
          </section>

          <div className="grid min-w-0 content-start gap-24 lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-32))] lg:self-start">
            <section
              aria-labelledby="contact-next-title"
              data-surface="dark"
              className="rounded-feature bg-surface-deep p-32 text-ink-on-deep"
            >
              <h2 id="contact-next-title" className="text-h3">
                {c.nextTitle}
              </h2>
              <ol className="mt-24 grid gap-24">
                {c.next.map((step, i) => (
                  <li key={step.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-16">
                    <span
                      aria-hidden="true"
                      className="grid size-[2.25rem] place-items-center rounded-full border border-ink-secondary-on-deep/50 text-ui tabular-nums"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-button text-ink-on-deep">{step.title}</h3>
                      <p className="mt-4 text-ui font-regular text-ink-secondary-on-deep">
                        {step.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section
              aria-labelledby="contact-details-title"
              data-surface="light"
              className="rounded-feature border border-input/20 bg-surface p-32"
            >
              <h2 id="contact-details-title" className="text-h3 text-ink-brand">
                {c.detailsTitle}
              </h2>
              <ul className="mt-16 grid gap-24" lang={en}>
                {english.offices.map((office) => (
                  <li key={office.name} className="border-t border-input/25 pt-16">
                    <h3 className="mb-4 font-sans text-ui tracking-normal text-ink">
                      {office.name}
                    </h3>
                    <address className="grid gap-4 text-body text-ink-secondary not-italic">
                      <span className="text-ui font-regular text-ink-meta">{office.note}</span>
                      {office.lines.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                      <span>{office.phone}</span>
                      <span>
                        <TextLink
                          href={`mailto:${office.email}`}
                          className="inline-flex min-h-control items-center rounded-control wrap-anywhere"
                        >
                          {office.email}
                        </TextLink>
                      </span>
                      <span>{office.businessId}</span>
                    </address>
                  </li>
                ))}
              </ul>
              <p className="mt-16">
                <ArrowLink href={MAP_HREF}>{c.maps}</ArrowLink>
              </p>
            </section>
          </div>
        </Container>
      </Section>

      {/* Our partners: Helios Group map, moved here from the footer (owner request, 17 Dec 2026). */}
      <Section ground="navy" aria-labelledby="partners-title" spacing="none" className="py-64 lg:py-96">
        <Container className="grid grid-cols-1 gap-24 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:items-center md:gap-48">
          <div>
            <h2 id="partners-title" lang={en} className="text-h2">
              {english.partnersTitle}
            </h2>
            <p className="mt-12 max-w-[16rem] text-body text-ink-secondary-on-deep">
              {frameCopy[locale].groupLine}
            </p>
          </div>
          <PartnerMap
            partners={english.partners}
            mapLabel={english.partnersMapLabel}
            closeLabel={english.closePartnerDetails}
            lang={en}
          />
        </Container>
      </Section>
    </>
  );
}
