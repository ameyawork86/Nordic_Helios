import type { Locale } from "./i18n";
import { pages } from "./routes";

/*
 * Site frame copy: header, drawer and footer.
 *
 * Sources: PRD 8.5 (UI strings), PRD 6.5.1 (group block heading),
 * docs/content/nordic-prototype-copy.md section 5 (shared copy).
 * Every Finnish string is a draft [FI review].
 *
 * PRD 8.5: copy outside its tables stays English on Finnish pages, marked
 * lang="en". Those strings are in `english` below and are rendered with
 * lang="en" on Finnish pages.
 *
 * nav.teams: PRD 8.5 shows "Omistautuneet tiimit" until the native
 * reviewer chooses it or "Omat tiimit" (the copy file's draft).
 */

export type NavItem = { label: string; href: string };

type FrameCopy = {
  skipToMain: string;
  navLabel: string;
  menu: string;
  close: string;
  cta: string;
  cookieSettings: string;
  /** Accessible name suffix for the logo link (PRD 4.5). */
  logoHome: string;
  groupTitle: string;
  groupLine: string;
  nav: NavItem[];
  /** Header "How can we help?" panel (Proposed, step 5; Reaktor, L&T). */
  helpTitle: string;
  helpChips: { label: string; intent?: Intent; href?: string }[];
  reduceMotion: string;
  officesTitle: string;
  /**
   * Desktop header menu (Proposed, redesign 17 Dec 2026; mega panels after
   * https://www.zuehlke.com/en, checked 17 Dec 2026). The flat `nav` list
   * above stays the source for the drawer and the footer.
   */
  megaMenu: {
    services: string;
    insights: string;
    servicesIntro: { title: string; text: string };
    serviceLinks: { label: string; text: string; href: string }[];
    /** AI services page (added December 2026). */
    aiItem: { label: string; text: string; tag: string; href: string };
    featured: string;
    featuredLink: string;
    insightsIntro: string;
    allInsights: string;
  };
  /** Footer CTA band with the text marquee (Proposed, redesign). */
  footerCta: { title: string; text: string; button: string; marquee: string };
};

/** Team-builder intents (PRD 6.4.2). */
export type Intent = "team" | "consulting" | "general";

function nav(locale: Locale, labels: [string, string, string, string, string, string, string]): NavItem[] {
  const hrefs = [
    pages.dedicatedTeams[locale],
    pages.techConsulting[locale],
    pages.aiServices[locale],
    pages.howWeWork[locale],
    pages.references[locale],
    pages.insights[locale],
    pages.contact[locale],
  ];
  return labels.map((label, i) => ({ label, href: hrefs[i] }));
}

export const frameCopy: Record<Locale, FrameCopy> = {
  en: {
    skipToMain: "Skip to main content",
    navLabel: "Main",
    menu: "Menu",
    close: "Close",
    cta: "Build your team",
    cookieSettings: "Cookie settings",
    logoHome: "home",
    groupTitle: "Part of Helios Group",
    groupLine: "Nordic Helios is part of Helios Group.",
    helpTitle: "How can we help?",
    helpChips: [
      { label: "A dedicated team", intent: "team" },
      { label: "Tech consulting", intent: "consulting" },
      { label: "Something else", intent: "general" },
      { label: "See references", href: pages.references.en },
    ],
    reduceMotion: "Reduce motion",
    officesTitle: "Offices",
    megaMenu: {
      services: "Services",
      insights: "Insights",
      servicesIntro: {
        title: "Software teams and tech consulting for Nordic companies",
        text: "A Nordic technical architect and project manager, with a remote team in India that you choose.",
      },
      serviceLinks: [
        {
          label: "Dedicated teams",
          text: "Choose the roles. We put the team together around your Nordic lead.",
          href: pages.dedicatedTeams.en,
        },
        {
          label: "Tech consulting",
          text: "Pick technology that fits: reach the market faster or lower IT costs.",
          href: pages.techConsulting.en,
        },
        {
          label: "How we work",
          text: "The hybrid model, from first call to a working team.",
          href: pages.howWeWork.en,
        },
      ],
      aiItem: {
        label: "AI services",
        text: "AI audits, AI integration, AI in your software and custom AI solutions.",
        tag: "New",
        href: pages.aiServices.en,
      },
      featured: "Featured reference",
      featuredLink: "See all references",
      insightsIntro: "Nordic takes on Helios articles: AI, data and delivery.",
      allInsights: "All insights",
    },
    footerCta: {
      title: "Let's meet and talk about your IT needs",
      text: "Tell us what you need. We will get back to you to arrange a call or a meeting.",
      button: "Book a call",
      marquee: "Let's talk about your team",
    },
    nav: nav("en", [
      "Dedicated teams",
      "Tech consulting",
      "AI services",
      "How we work",
      "References",
      "Insights",
      "Contact",
    ]),
  },
  fi: {
    skipToMain: "Siirry pääsisältöön",
    navLabel: "Päävalikko",
    menu: "Valikko",
    close: "Sulje",
    cta: "Kokoa tiimisi",
    cookieSettings: "Evästeasetukset",
    logoHome: "etusivu",
    groupTitle: "Osa Helios Groupia",
    groupLine: "Nordic Helios on osa Helios Groupia.",
    // "Miten voimme auttaa?" is the copy file's contact-form label (section 4.2).
    helpTitle: "Miten voimme auttaa?",
    helpChips: [
      { label: "Oma kehitystiimi", intent: "team" },
      { label: "Teknologiakonsultointi", intent: "consulting" },
      { label: "Jotain muuta", intent: "general" },
      { label: "Katso referenssit", href: pages.references.fi },
    ],
    // Not in PRD 8.5: draft [FI review].
    reduceMotion: "Vähennä liikettä",
    officesTitle: "Toimistot",
    // Menu and footer CTA strings are drafts [FI review].
    megaMenu: {
      services: "Palvelut",
      insights: "Artikkelit",
      servicesIntro: {
        title: "Ohjelmistotiimit ja teknologiakonsultointi pohjoismaisille yrityksille",
        text: "Pohjoismainen tekninen arkkitehti ja projektipäällikkö sekä valitsemasi etätiimi Intiassa.",
      },
      serviceLinks: [
        {
          label: "Omistautuneet tiimit",
          text: "Valitse roolit. Kokoamme tiimin pohjoismaisen vetäjäsi ympärille.",
          href: pages.dedicatedTeams.fi,
        },
        {
          label: "Teknologiakonsultointi",
          text: "Oikeat teknologiat: nopeammin markkinoille tai pienemmät IT-kustannukset.",
          href: pages.techConsulting.fi,
        },
        {
          label: "Näin työskentelemme",
          text: "Hybridimalli ensimmäisestä puhelusta toimivaan tiimiin.",
          href: pages.howWeWork.fi,
        },
      ],
      aiItem: {
        label: "Tekoälypalvelut",
        text: "Tekoälyauditointi, tekoälyn integrointi, tekoäly ohjelmistoosi ja räätälöidyt ratkaisut.",
        tag: "Uusi",
        href: pages.aiServices.fi,
      },
      featured: "Nostettu referenssi",
      featuredLink: "Kaikki referenssit",
      insightsIntro: "Pohjoismaisia näkökulmia Helios-artikkeleihin: tekoäly, data ja toimitus.",
      allInsights: "Kaikki artikkelit",
    },
    footerCta: {
      title: "Tavataan ja keskustellaan IT-tarpeistasi",
      text: "Kerro, mitä tarvitset. Otamme yhteyttä ja sovimme puhelun tai tapaamisen.",
      button: "Varaa puhelu",
      marquee: "Puhutaan tiimistäsi",
    },
    nav: nav("fi", [
      "Omistautuneet tiimit",
      "Teknologiakonsultointi",
      "Tekoälypalvelut",
      "Näin työskentelemme",
      "Referenssit",
      "Artikkelit",
      "Yhteystiedot",
    ]),
  },
  sv: {
    skipToMain: "Hoppa till huvudinnehållet",
    navLabel: "Huvudmeny",
    menu: "Meny",
    close: "Stäng",
    cta: "Bygg ditt team",
    cookieSettings: "Cookieinställningar",
    logoHome: "startsida",
    groupTitle: "En del av Helios Group",
    groupLine: "Nordic Helios är en del av Helios Group.",
    helpTitle: "Hur kan vi hjälpa till?",
    helpChips: [
      { label: "Ett dedikerat team", intent: "team" },
      { label: "Teknisk rådgivning", intent: "consulting" },
      { label: "Något annat", intent: "general" },
      { label: "Se referenser", href: pages.references.sv },
    ],
    reduceMotion: "Minska rörelse",
    officesTitle: "Kontor",
    megaMenu: {
      services: "Tjänster",
      insights: "Artiklar",
      servicesIntro: {
        title: "Mjukvaruteam, AI och teknisk rådgivning för nordiska företag",
        text: "En nordisk teknisk arkitekt och projektledare, med ett team i Indien som du väljer.",
      },
      serviceLinks: [
        {
          label: "Dedikerade team",
          text: "Välj rollerna. Vi bygger teamet runt din nordiska ledare.",
          href: pages.dedicatedTeams.sv,
        },
        {
          label: "Teknisk rådgivning",
          text: "Rätt teknik: snabbare ut på marknaden eller lägre IT-kostnader.",
          href: pages.techConsulting.sv,
        },
        {
          label: "Så arbetar vi",
          text: "Hybridmodellen, från första samtalet till ett team som levererar.",
          href: pages.howWeWork.sv,
        },
      ],
      aiItem: {
        label: "AI-tjänster",
        text: "AI-revision, AI-integration, AI i din mjukvara och skräddarsydda AI-lösningar.",
        tag: "Ny",
        href: pages.aiServices.sv,
      },
      featured: "Utvald referens",
      featuredLink: "Alla referenser",
      insightsIntro: "Nordiska perspektiv på Helios-artiklar: AI, data och leverans.",
      allInsights: "Alla artiklar",
    },
    footerCta: {
      title: "Låt oss träffas och prata om dina IT-behov",
      text: "Berätta vad du behöver. Vi hör av oss för att boka ett samtal eller ett möte.",
      button: "Boka ett samtal",
      marquee: "Låt oss prata om ditt team",
    },
    nav: nav("sv", [
      "Dedikerade team",
      "Teknisk rådgivning",
      "AI-tjänster",
      "Så arbetar vi",
      "Referenser",
      "Artiklar",
      "Kontakt",
    ]),
  },
  nb: {
    skipToMain: "Gå til hovedinnholdet",
    navLabel: "Hovedmeny",
    menu: "Meny",
    close: "Lukk",
    cta: "Bygg teamet ditt",
    cookieSettings: "Innstillinger for informasjonskapsler",
    logoHome: "forside",
    groupTitle: "En del av Helios Group",
    groupLine: "Nordic Helios er en del av Helios Group.",
    helpTitle: "Hvordan kan vi hjelpe?",
    helpChips: [
      { label: "Et dedikert team", intent: "team" },
      { label: "Teknisk rådgivning", intent: "consulting" },
      { label: "Noe annet", intent: "general" },
      { label: "Se referanser", href: pages.references.nb },
    ],
    reduceMotion: "Reduser bevegelse",
    officesTitle: "Kontorer",
    megaMenu: {
      services: "Tjenester",
      insights: "Artikler",
      servicesIntro: {
        title: "Programvareteam, AI og teknisk rådgivning for nordiske bedrifter",
        text: "En nordisk teknisk arkitekt og prosjektleder, med et team i India som du velger.",
      },
      serviceLinks: [
        {
          label: "Dedikerte team",
          text: "Velg rollene. Vi setter sammen teamet rundt din nordiske leder.",
          href: pages.dedicatedTeams.nb,
        },
        {
          label: "Teknisk rådgivning",
          text: "Riktig teknologi: raskere ut i markedet eller lavere IT-kostnader.",
          href: pages.techConsulting.nb,
        },
        {
          label: "Slik jobber vi",
          text: "Hybridmodellen, fra første samtale til et team som leverer.",
          href: pages.howWeWork.nb,
        },
      ],
      aiItem: {
        label: "AI-tjenester",
        text: "AI-revisjon, AI-integrasjon, AI i programvaren din og skreddersydde AI-løsninger.",
        tag: "Ny",
        href: pages.aiServices.nb,
      },
      featured: "Utvalgt referanse",
      featuredLink: "Alle referanser",
      insightsIntro: "Nordiske perspektiver på Helios-artikler: AI, data og leveranse.",
      allInsights: "Alle artikler",
    },
    footerCta: {
      title: "La oss møtes og snakke om IT-behovene dine",
      text: "Fortell oss hva du trenger. Vi tar kontakt for å avtale en samtale eller et møte.",
      button: "Book en samtale",
      marquee: "La oss snakke om teamet ditt",
    },
    nav: nav("nb", [
      "Dedikerte team",
      "Teknisk rådgivning",
      "AI-tjenester",
      "Slik jobber vi",
      "Referanser",
      "Artikler",
      "Kontakt",
    ]),
  },
  da: {
    skipToMain: "Gå til hovedindholdet",
    navLabel: "Hovedmenu",
    menu: "Menu",
    close: "Luk",
    cta: "Byg dit team",
    cookieSettings: "Cookieindstillinger",
    logoHome: "forside",
    groupTitle: "En del af Helios Group",
    groupLine: "Nordic Helios er en del af Helios Group.",
    helpTitle: "Hvordan kan vi hjælpe?",
    helpChips: [
      { label: "Et dedikeret team", intent: "team" },
      { label: "Teknisk rådgivning", intent: "consulting" },
      { label: "Noget andet", intent: "general" },
      { label: "Se referencer", href: pages.references.da },
    ],
    reduceMotion: "Reducer bevægelse",
    officesTitle: "Kontorer",
    megaMenu: {
      services: "Ydelser",
      insights: "Artikler",
      servicesIntro: {
        title: "Softwareteams, AI og teknisk rådgivning til nordiske virksomheder",
        text: "En nordisk teknisk arkitekt og projektleder, med et team i Indien, som du selv vælger.",
      },
      serviceLinks: [
        {
          label: "Dedikerede teams",
          text: "Vælg rollerne. Vi sætter teamet sammen omkring din nordiske leder.",
          href: pages.dedicatedTeams.da,
        },
        {
          label: "Teknisk rådgivning",
          text: "Den rigtige teknologi: hurtigere på markedet eller lavere IT-omkostninger.",
          href: pages.techConsulting.da,
        },
        {
          label: "Sådan arbejder vi",
          text: "Hybridmodellen, fra første samtale til et team, der leverer.",
          href: pages.howWeWork.da,
        },
      ],
      aiItem: {
        label: "AI-ydelser",
        text: "AI-audit, AI-integration, AI i din software og skræddersyede AI-løsninger.",
        tag: "Ny",
        href: pages.aiServices.da,
      },
      featured: "Udvalgt reference",
      featuredLink: "Alle referencer",
      insightsIntro: "Nordiske perspektiver på Helios-artikler: AI, data og levering.",
      allInsights: "Alle artikler",
    },
    footerCta: {
      title: "Lad os mødes og tale om dine IT-behov",
      text: "Fortæl os, hvad du har brug for. Vi vender tilbage for at aftale et opkald eller et møde.",
      button: "Book en samtale",
      marquee: "Lad os tale om dit team",
    },
    nav: nav("da", [
      "Dedikerede teams",
      "Teknisk rådgivning",
      "AI-ydelser",
      "Sådan arbejder vi",
      "Referencer",
      "Artikler",
      "Kontakt",
    ]),
  },
};

/** Language switcher (PRD 6.6.1, 8.5). Each string is in its own language. */
export const languageCopy: Record<Locale, { code: string; name: string; hidden: string }> = {
  en: { code: "EN", name: "English", hidden: "English, switch to English" },
  fi: { code: "FI", name: "Suomi", hidden: "Suomi, vaihda kieli suomeksi" },
  sv: { code: "SV", name: "Svenska", hidden: "Svenska, byt språk till svenska" },
  nb: { code: "NB", name: "Norsk", hidden: "Norsk, bytt språk til norsk" },
  da: { code: "DA", name: "Dansk", hidden: "Dansk, skift sprog til dansk" },
};

/*
 * English-only strings (not in the PRD 8.5 tables). On Finnish pages they
 * are rendered with lang="en".
 */
export const english = {
  /** Endorsement line (PRD 4.5). Kept in English as a brand line. */
  endorsement: "a Helios company",
  /** Footer brand sentence. [Copy] Placeholder in the brand voice. */
  brandSentence: "Dedicated software teams, AI and tech consulting for companies in Finland, Sweden, Norway and Denmark.",
  footerNavLabel: "Footer",
  explore: "Explore",
  contact: "Contact",
  legal: "Legal",
  legalLinks: [
    { label: "Privacy policy", page: "privacy" },
    { label: "Cookie policy", page: "cookies" },
    { label: "Terms of use", page: "terms" },
    { label: "Accessibility statement", page: "accessibility" },
  ] as const,
  /** No route yet: PRD 6.5.2 marks it [Verify: does a group channel exist]. */
  whistleblowing: "Whistleblowing channel [Verify]",
  /**
   * Per-office contact blocks. Nordic Helios is based in Tampere, Finland (group facts
   * sheet, December 2026). Its street address and business ID are not published yet, so
   * they are left out; the Nordic phone and email are the ones heliossolutions.co lists.
   */
  offices: [
    {
      name: "Nordic Helios",
      note: "Tampere, Finland",
      lines: ["Tampere, Finland"],
      phone: "+46 101 388 857",
      email: "sweden@heliossolutions.co",
      businessId: "",
    },
    {
      name: "Helios Solutions (group engineering centre)",
      note: "Vadodara, India",
      lines: ["802 Iscon Atria 2, Gotri Road", "Vadodara 390021, Gujarat, India"],
      phone: "+91 98797 17763",
      email: "info@heliossolutions.co",
      businessId: "",
    },
  ],
  /** [Verify: entity name, from the legal baseline, delivery plan S2] */
  copyright: "© 2026 Nordic Helios, part of the Helios Group",
  /**
   * Footer "Our partners" map (Proposed, owner request 17 Dec 2026; replaces
   * the PRD 6.5.1 sister-brand list and the office blocks; layout after the
   * locations map on https://netcompany.com/, checked 17 Dec 2026).
   *
   * Every fact below was read on the company's own site on 17 Dec 2026.
   * Logos are the files each site serves in its header (public/partners/).
   * Marker positions are the published office cities (lat, lon).
   * Links go to each home page (PRD 2.4 rule 5) and open in the same tab.
   */
  partnersTitle: "Our partners",
  partnersMapLabel: "Partners on the map",
  closePartnerDetails: "Close company details",
  partners: [
    {
      id: "helios-benelux",
      name: "Helios Benelux",
      // Legal name from the footer of heliosbenelux.nl.
      fullName: "Helios Benelux B.V.",
      location: "Netherlands",
      /*
       * [Verify] Two sources disagree, so no street address is shown:
       * heliosbenelux.nl/channel-partner/hs-techbuddy (footer, 2023):
       * Edisonbaan 14a, 3439 MN Nieuwegein. Creditsafe register entry
       * (KvK 81940335): Luxemburgstraat 29, 2552 's-Gravenhage.
       */
      address: null,
      href: "https://heliosbenelux.nl/",
      domain: "heliosbenelux.nl",
      logo: { src: "/partners/helios-benelux.png", width: 295, height: 56 },
      // Nieuwegein, the city on the company's own site.
      lat: 52.03,
      lon: 5.08,
      markerPlacement: "west",
    },
    {
      id: "swiss-helios",
      name: "Swiss Helios",
      // Legal name from heliossolutions.co ("SwissHelios LLC").
      fullName: "SwissHelios LLC",
      location: "Epalinges (Lausanne), Switzerland",
      // swisshelios.com and heliossolutions.co/connect-with-us/.
      address: ["Route du Village 4", "1066 Epalinges", "Switzerland"],
      href: "https://www.swisshelios.com/",
      domain: "swisshelios.com",
      logo: { src: "/partners/swisshelios.png", width: 871, height: 191 },
      lat: 46.55,
      lon: 6.67,
      markerPlacement: "south",
      mapLocation: "Epalinges, Switzerland",
    },
    {
      id: "marici",
      name: "Marici",
      // Full name from heliossolutions.co ("Marici Technology Solutions").
      fullName: "Marici Technology Solutions",
      location: "Seattle, United States",
      // marici.io footer.
      address: ["1420 Terry Ave #502", "Seattle, WA 98101", "United States"],
      href: "https://marici.io/",
      domain: "marici.io",
      logo: { src: "/partners/marici.png", width: 250, height: 67 },
      lat: 47.61,
      lon: -122.33,
      markerPlacement: "center",
    },
    {
      id: "helios-solutions",
      name: "Helios Solutions",
      fullName: "Helios Solutions",
      location: "Vadodara, India",
      // heliossolutions.co/connect-with-us/.
      address: ["802 Iscon Atria 2, Gotri Road", "Vadodara 390021, Gujarat", "India"],
      href: "https://www.heliossolutions.co/",
      domain: "heliossolutions.co",
      logo: { src: "/partners/helios-solutions.png", width: 266, height: 47 },
      lat: 22.31,
      lon: 73.14,
      markerPlacement: "center",
    },
  ],
  stubBody: "Content arrives in step 6",
} as const;

// Nordic Helios is shown on the map alongside the four partner records.
export const nordicHeliosMapLocation = {
  id: "nordic-helios",
  name: "Nordic Helios",
  fullName: "Nordic Helios",
  location: "Tampere, Finland",
  address: null,
  href: "https://nordichelios.com/",
  domain: "nordichelios.com",
  logo: { src: "/brand/nordic-helios-logo-white.png", width: 206, height: 54 },
  lat: 61.5,
  lon: 23.76,
  markerPlacement: "northEast",
} as const;
