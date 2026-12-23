import { locales, type Locale } from "./i18n";
import { posts } from "./content/insights";

/*
 * Page routes per language (PRD 5.1). English and Finnish slugs are
 * Proposed (D16); Finnish slugs need native review. The Insights section
 * slug is open decision D21.
 */
export const pages = {
  home: { en: "/", fi: "/fi/", sv: "/sv/", nb: "/nb/", da: "/da/" },
  // Service pages (owner request, 17 Dec 2026; Proposed slugs, Nordic slugs need native review).
  dedicatedTeams: { en: "/dedicated-teams/", fi: "/fi/omistautuneet-tiimit/", sv: "/sv/dedikerade-team/", nb: "/nb/dedikerte-team/", da: "/da/dedikerede-teams/" },
  techConsulting: { en: "/tech-consulting/", fi: "/fi/teknologiakonsultointi/", sv: "/sv/teknisk-radgivning/", nb: "/nb/teknisk-radgivning/", da: "/da/teknisk-raadgivning/" },
  aiServices: { en: "/ai-services/", fi: "/fi/tekoalypalvelut/", sv: "/sv/ai-tjanster/", nb: "/nb/ai-tjenester/", da: "/da/ai-ydelser/" },
  howWeWork: { en: "/how-we-work/", fi: "/fi/nain-tyoskentelemme/", sv: "/sv/sa-arbetar-vi/", nb: "/nb/slik-jobber-vi/", da: "/da/saadan-arbejder-vi/" },
  contact: { en: "/contact-us/", fi: "/fi/ota-yhteytta/", sv: "/sv/kontakt/", nb: "/nb/kontakt/", da: "/da/kontakt/" },
  references: { en: "/references/", fi: "/fi/referenssit/", sv: "/sv/referenser/", nb: "/nb/referanser/", da: "/da/referencer/" },
  insights: { en: "/insights/", fi: "/fi/artikkelit/", sv: "/sv/artiklar/", nb: "/nb/artikler/", da: "/da/artikler/" },
  privacy: { en: "/privacy/", fi: "/fi/tietosuoja/", sv: "/sv/integritet/", nb: "/nb/personvern/", da: "/da/privatliv/" },
  cookies: { en: "/cookies/", fi: "/fi/evasteet/", sv: "/sv/cookies/", nb: "/nb/informasjonskapsler/", da: "/da/cookies/" },
  terms: { en: "/terms/", fi: "/fi/kayttoehdot/", sv: "/sv/villkor/", nb: "/nb/vilkar/", da: "/da/vilkaar/" },
  accessibility: { en: "/accessibility/", fi: "/fi/saavutettavuus/", sv: "/sv/tillganglighet/", nb: "/nb/tilgjengelighet/", da: "/da/tilgaengelighed/" },
} as const satisfies Record<string, Record<Locale, string>>;

export type PageKey = keyof typeof pages;

/** Home page anchors (PRD 5.2). The sections arrive in step 5. */
export const anchors = {
  teams: { en: "/#teams", fi: "/fi/#tiimit", sv: "/sv/#team", nb: "/nb/#team", da: "/da/#teams" },
  consulting: { en: "/#consulting", fi: "/fi/#konsultointi", sv: "/sv/#radgivning", nb: "/nb/#radgivning", da: "/da/#raadgivning" },
  howWeWork: { en: "/#how-we-work", fi: "/fi/#nain-tyoskentelemme", sv: "/sv/#sa-arbetar-vi", nb: "/nb/#slik-jobber-vi", da: "/da/#saadan-arbejder-vi" },
  buildTeam: { en: "/#build-your-team", fi: "/fi/#kokoa-tiimisi", sv: "/sv/#bygg-ditt-team", nb: "/nb/#bygg-teamet-ditt", da: "/da/#byg-dit-team" },
} as const satisfies Record<string, Record<Locale, string>>;

function normalise(path: string): string {
  const clean = path.split(/[?#]/)[0] || "/";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

/** The page key for a pathname, or undefined if it is not in the map. */
export function pageKeyFor(pathname: string): PageKey | undefined {
  const path = normalise(pathname);
  return (Object.keys(pages) as PageKey[]).find(
    (key) => locales.some((l) => pages[key][l] === path),
  );
}

/**
 * Language switcher target (PRD 6.6.1): the same page in the other
 * language. With no equivalent, the nearest parent that exists: for an
 * Insights post, the other language's listing; otherwise that language's
 * home page.
 */
export function alternateHref(pathname: string, target: Locale): string {
  const key = pageKeyFor(pathname);
  if (key) return pages[key][target];
  const path = normalise(pathname);
  for (const locale of locales) {
    if (path.startsWith(pages.insights[locale])) {
      // An article with a version in the target language maps to it.
      const slug = path.slice(pages.insights[locale].length).replace(/\/$/, "");
      const post = posts.find((p) => p.slug[locale] === slug);
      if (post) return `${pages.insights[target]}${post.slug[target]}/`;
      return pages.insights[target];
    }
  }
  return pages.home[target];
}

/**
 * Prototype-only routes (PRD 5.1, Proposed): the 404 and 410 templates and
 * the styleguide. They are not in `pages`, so the language switcher sends
 * them to the home page.
 */
export const demoPages = {
  notFound: { en: "/404-demo/", fi: "/fi/404-demo/", sv: "/sv/404-demo/", nb: "/nb/404-demo/", da: "/da/404-demo/" },
  gone: { en: "/410-demo/", fi: "/fi/410-demo/", sv: "/sv/410-demo/", nb: "/nb/410-demo/", da: "/da/410-demo/" },
} as const satisfies Record<string, Record<Locale, string>>;

const styleguidePath = "/styleguide/";

/** True when the pathname is a route this app serves (used by src/proxy.ts). */
export function isKnownPath(pathname: string): boolean {
  const path = normalise(pathname);
  if (path === styleguidePath) return true;
  for (const group of [pages, demoPages]) {
    for (const entry of Object.values(group)) {
      if (locales.some((l) => entry[l] === path)) return true;
    }
  }
  return posts.some((p) =>
    locales.some((l) => `${pages.insights[l]}${p.slug[l]}/` === path),
  );
}

/** True when the pathname is the given page (for aria-current). */
export function isCurrent(pathname: string, href: string): boolean {
  return !href.includes("#") && normalise(pathname) === normalise(href);
}

/** The id of a home page section, from its anchor (for example "tiimit"). */
export function anchorId(key: keyof typeof anchors, locale: Locale): string {
  return anchors[key][locale].split("#")[1];
}

/** hreflang alternates for a page: every language version plus x-default (English). */
export function languageAlternates(key: PageKey): Record<string, string> {
  return { ...Object.fromEntries(locales.map((l) => [l, pages[key][l]])), "x-default": pages[key].en };
}
