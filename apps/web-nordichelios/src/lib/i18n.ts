export const locales = ["en", "fi", "sv", "nb", "da"] as const;
export type Locale = (typeof locales)[number];

/** Base path per locale (PRD 5.1): English at "/", the Nordic languages under their code. */
export const localeBasePath: Record<Locale, string> = {
  en: "/",
  fi: "/fi/",
  sv: "/sv/",
  nb: "/nb/",
  da: "/da/",
};

/** The locale of a pathname, from its first segment. */
export function localeOf(pathname: string): Locale {
  const first = pathname.split("/")[1];
  return (locales as readonly string[]).includes(first) && first !== "en" ? (first as Locale) : "en";
}

/** Suffix for prototype page titles. */
export const prototypeLabel: Record<Locale, string> = {
  en: "prototype",
  fi: "prototyyppi",
  sv: "prototyp",
  nb: "prototype",
  da: "prototype",
};

/** Prototype strip and home placeholder. Nordic strings are pending native review. */
export const strings: Record<Locale, { prototypeStrip: string; placeholder: string }> = {
  en: {
    prototypeStrip: "Prototype with demo content",
    placeholder: "Nordic Helios prototype, home page arrives in step 5",
  },
  fi: {
    prototypeStrip: "Prototyyppi, esimerkkisisältöä",
    placeholder: "Nordic Helios -prototyyppi, etusivu tulee vaiheessa 5",
  },
  sv: {
    prototypeStrip: "Prototyp med exempelinnehåll",
    placeholder: "Nordic Helios prototyp",
  },
  nb: {
    prototypeStrip: "Prototype med eksempelinnhold",
    placeholder: "Nordic Helios prototype",
  },
  da: {
    prototypeStrip: "Prototype med eksempelindhold",
    placeholder: "Nordic Helios prototype",
  },
};

/** Small UI labels shared by several components. */
export const uiLabels: Record<Locale, { steps: string; step: string; allInsights: string; changeLanguage: string; review: string }> = {
  en: { steps: "Steps", step: "Step", allInsights: "All insights", changeLanguage: ", change language", review: "" },
  fi: { steps: "Vaiheet", step: "Vaihe", allInsights: "Kaikki artikkelit", changeLanguage: ", vaihda kieltä", review: "[FI review]" },
  sv: { steps: "Steg", step: "Steg", allInsights: "Alla artiklar", changeLanguage: ", byt språk", review: "[SV review]" },
  nb: { steps: "Steg", step: "Steg", allInsights: "Alle artikler", changeLanguage: ", bytt språk", review: "[NB review]" },
  da: { steps: "Trin", step: "Trin", allInsights: "Alle artikler", changeLanguage: ", skift sprog", review: "[DA review]" },
};
