import type { Metadata } from "next";
import Image from "next/image";
import { AuroraField } from "@/components/blocks/hero";
import { ArrowLink, Container } from "@/components/ui";
import { prototypeLabel, type Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * 404 and 410 templates (PRD 5.3, 6.6.3). Sun mark, one H1, links to
 * Home, References and Contact. The language switcher is in the page
 * frame (header and footer). Language follows the path prefix: the
 * Finnish template renders under /fi/.
 *
 * English H1s are the PRD's [Copy] working text. Finnish strings are
 * drafts (not in PRD 8.5) [FI review].
 */

export type ErrorKind = "404" | "410";

const copy: Record<
  Locale,
  Record<ErrorKind, { h1: string; text: string }> & {
    links: string;
    home: string;
    references: string;
    contact: string;
  }
> = {
  en: {
    "404": {
      h1: "This page does not exist",
      text: "The address may be mistyped, or the page may have moved. These pages can help.",
    },
    "410": {
      h1: "This page has been removed",
      text: "We took this page down on purpose. These pages can help.",
    },
    links: "Helpful pages",
    home: "Home",
    references: "References",
    contact: "Contact",
  },
  fi: {
    "404": {
      h1: "Tätä sivua ei ole olemassa",
      text: "Osoitteessa voi olla kirjoitusvirhe, tai sivu on siirretty. Näistä sivuista voi olla apua.",
    },
    "410": {
      h1: "Tämä sivu on poistettu",
      text: "Poistimme tämän sivun tarkoituksella. Näistä sivuista voi olla apua.",
    },
    links: "Hyödyllisiä sivuja",
    home: "Etusivu",
    references: "Referenssit",
    contact: "Yhteystiedot",
  },
  sv: {
    "404": { h1: "Sidan finns inte", text: "Adressen kan vara felstavad, eller så har sidan flyttats. De här sidorna kan hjälpa." },
    "410": { h1: "Sidan har tagits bort", text: "Vi har tagit bort sidan med avsikt. De här sidorna kan hjälpa." },
    links: "Användbara sidor",
    home: "Start",
    references: "Referenser",
    contact: "Kontakt",
  },
  nb: {
    "404": { h1: "Denne siden finnes ikke", text: "Adressen kan være feilskrevet, eller siden kan være flyttet. Disse sidene kan hjelpe." },
    "410": { h1: "Denne siden er fjernet", text: "Vi har fjernet denne siden med vilje. Disse sidene kan hjelpe." },
    links: "Nyttige sider",
    home: "Forside",
    references: "Referanser",
    contact: "Kontakt",
  },
  da: {
    "404": { h1: "Siden findes ikke", text: "Adressen kan være stavet forkert, eller siden kan være flyttet. Disse sider kan hjælpe." },
    "410": { h1: "Siden er fjernet", text: "Vi har fjernet siden med vilje. Disse sider kan hjælpe." },
    links: "Nyttige sider",
    home: "Forside",
    references: "Referencer",
    contact: "Kontakt",
  },
};

export function errorMetadata(kind: ErrorKind, locale: Locale): Metadata {
  return {
    title: {
      absolute: `${copy[locale][kind].h1} | Nordic Helios (${prototypeLabel[locale]})`,
    },
  };
}

export function ErrorPage({ kind, locale }: { kind: ErrorKind; locale: Locale }) {
  const c = copy[locale];
  const links = [
    { label: c.home, href: pages.home[locale] },
    { label: c.references, href: pages.references[locale] },
    { label: c.contact, href: pages.contact[locale] },
  ];
  return (
    <section
      data-ground="paper"
      className="relative isolate -mt-(--site-header-height) overflow-hidden bg-surface-page pt-[calc(var(--site-header-height)+var(--space-64))] pb-96 text-ink"
    >
      <AuroraField quiet />
      <Container className="relative grid gap-48 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
        <div className="max-w-measure">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(5rem,3rem+8vw,10rem)] leading-none font-semibold tracking-[-0.04em] text-ink-brand/15 tabular-nums"
          >
            {kind}
          </p>
          <p className="sr-only">{kind}</p>
          <h1 className="mt-16 text-section text-ink-brand">{c[kind].h1}</h1>
          <p className="mt-16 text-lead text-ink-secondary">{c[kind].text}</p>
          <nav aria-label={c.links} className="mt-32">
            <ul className="flex flex-wrap gap-x-24 gap-y-4">
              {links.map((link) => (
                <li key={link.href}>
                  <ArrowLink href={link.href}>{link.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-feature bg-surface-cool">
          <Image
            src="/images/snowforest.jpg"
            alt=""
            fill
            sizes="(width >= 64rem) 36rem, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
