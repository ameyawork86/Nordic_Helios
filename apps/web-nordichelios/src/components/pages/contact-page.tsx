import type { Metadata } from "next";
import { PageHero } from "@/components/blocks/hero";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Container, Section, TextLink } from "@/components/ui";
import { PartnerMap } from "@/components/site/partner-map";
import { english, frameCopy } from "@/lib/copy";
import { prototypeLabel, type Locale } from "@/lib/i18n";
import { pages, languageAlternates } from "@/lib/routes";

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
      "Contact Nordic Helios in Tampere, Finland, to talk about a dedicated software team, AI or tech consulting for your company. Send the form or book a call, and we will get back to you to arrange a call or a meeting in Tampere or online. Nordic Helios is part of the Helios Group.",
    formTitle: "Send us a message",
    formIntro: "Share a few details and we will get back to you to arrange a call or a meeting.",
    message: "How can we help? (optional)",
    detailsTitle: "Contact details",
    maps: "Open Tampere in maps",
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
      "Ota yhteyttä Nordic Heliosiin Tampereella, kun haluat keskustella omasta ohjelmistotiimistä, tekoälystä tai teknologiakonsultoinnista. Lähetä lomake tai varaa puhelu, niin sovimme tapaamisen Tampereella tai verkossa. Nordic Helios on osa Helios-konsernia.",
    formTitle: "Lähetä viesti",
    formIntro: "Kerro muutama tieto, niin sovimme kanssasi puhelun tai tapaamisen.",
    message: "Miten voimme auttaa? (vapaaehtoinen)",
    detailsTitle: "Yhteystiedot",
    maps: "Avaa Tampere kartalla",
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
  sv: {
    metaTitle: "Kontakta Nordic Helios | Mjukvaruteam och AI",
    description: "Berätta för Nordic Helios om ditt behov av ett mjukvaruteam, AI eller teknisk rådgivning. Skicka formuläret eller boka ett samtal.",
    h1: "Kontakta Nordic Helios",
    answer:
      "Kontakta Nordic Helios i Tammerfors, Finland, för att prata om ett dedikerat mjukvaruteam, AI eller teknisk rådgivning för ditt företag. Skicka formuläret eller boka ett samtal, så hör vi av oss för ett samtal eller ett möte i Tammerfors eller online. Nordic Helios är en del av Helios-koncernen.",
    formTitle: "Skicka ett meddelande",
    formIntro: "Berätta lite om ditt behov, så hör vi av oss för att boka ett samtal eller ett möte.",
    message: "Hur kan vi hjälpa till? (valfritt)",
    detailsTitle: "Kontaktuppgifter",
    maps: "Öppna Tammerfors på kartan",
    nextTitle: "Vad händer sedan",
    next: [
      { title: "Du berättar vad du behöver", text: "Skicka formuläret eller boka ett samtal." },
      { title: "Vi hör av oss", text: "Vi bokar ett samtal eller ett möte för att gå igenom det." },
      { title: "Vi föreslår ett team", text: "Om ett dedikerat team passar föreslår vi roller och ett startdatum." },
    ],
  },
  nb: {
    metaTitle: "Kontakt Nordic Helios | Programvareteam og AI",
    description: "Fortell Nordic Helios om behovet ditt for et programvareteam, AI eller teknisk rådgivning. Send skjemaet eller book en samtale.",
    h1: "Kontakt Nordic Helios",
    answer:
      "Kontakt Nordic Helios i Tammerfors i Finland for å snakke om et dedikert programvareteam, AI eller teknisk rådgivning for bedriften din. Send skjemaet eller book en samtale, så tar vi kontakt for en samtale eller et møte i Tammerfors eller på nett. Nordic Helios er en del av Helios-konsernet.",
    formTitle: "Send oss en melding",
    formIntro: "Fortell litt om behovet ditt, så tar vi kontakt for å avtale en samtale eller et møte.",
    message: "Hvordan kan vi hjelpe? (valgfritt)",
    detailsTitle: "Kontaktinformasjon",
    maps: "Åpne Tammerfors i kart",
    nextTitle: "Hva skjer videre",
    next: [
      { title: "Du forteller hva du trenger", text: "Send skjemaet eller book en samtale." },
      { title: "Vi tar kontakt", text: "Vi avtaler en samtale eller et møte for å gå gjennom det." },
      { title: "Vi foreslår et team", text: "Passer et dedikert team, foreslår vi roller og en startdato." },
    ],
  },
  da: {
    metaTitle: "Kontakt Nordic Helios | Softwareteams og AI",
    description: "Fortæl Nordic Helios om dit behov for et softwareteam, AI eller teknisk rådgivning. Send formularen, eller book en samtale.",
    h1: "Kontakt Nordic Helios",
    answer:
      "Kontakt Nordic Helios i Tampere i Finland for at tale om et dedikeret softwareteam, AI eller teknisk rådgivning til din virksomhed. Send formularen, eller book en samtale, så vender vi tilbage og aftaler et opkald eller et møde i Tampere eller online. Nordic Helios er en del af Helios-koncernen.",
    formTitle: "Send os en besked",
    formIntro: "Fortæl lidt om dit behov, så vender vi tilbage for at aftale et opkald eller et møde.",
    message: "Hvordan kan vi hjælpe? (valgfrit)",
    detailsTitle: "Kontaktoplysninger",
    maps: "Åbn Tampere på kortet",
    nextTitle: "Hvad sker der nu",
    next: [
      { title: "Du fortæller, hvad du har brug for", text: "Send formularen, eller book en samtale." },
      { title: "Vi vender tilbage", text: "Vi aftaler et opkald eller et møde for at gennemgå det." },
      { title: "Vi foreslår et team", text: "Passer et dedikeret team, foreslår vi roller og en startdato." },
    ],
  },
};

/*
 * Map link to Tampere (group facts sheet, December 2026). The street address
 * is not published yet, so this is a plain link to a city search. A link
 * loads no third-party content on this page.
 */
const MAP_HREF = "https://www.openstreetmap.org/search?query=Tampere";

export function contactMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${prototypeLabel[locale]})` },
    description: c.description,
    alternates: { canonical: pages.contact[locale], languages: languageAlternates("contact") },
  };
}

export function ContactPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const en = locale !== "en" ? "en" : undefined;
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
