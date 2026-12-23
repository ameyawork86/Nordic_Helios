import type { Locale } from "@/lib/i18n";

/*
 * [Demo] Reference stories for the prototype (PRD 6.3.5). Five anonymised
 * cards built from the shared-library candidates 1 to 5. No client names,
 * real metrics or technology claims (PRD 2.4, 6.3.6). Titles are Nordic
 * Helios summaries, never the origin title (architecture 15.3).
 * Finnish strings are drafts [FI review].
 */

import { storyText } from "./nordic-langs";

type L = Record<Locale, string>;
type L2 = Record<"en" | "fi", string>;

export type StoryOutcome = { kind: "metric"; figure: string; label: L } | { kind: "text"; text: L };
type StoryOutcomeBase = { kind: "metric"; figure: string; label: L2 } | { kind: "text"; text: L2 };

export type Story = {
  id: 1 | 2 | 3 | 4 | 5;
  industry: L;
  client: L;
  title: L;
  challenge: L;
  outcome: StoryOutcome;
  tech: string[];
  /** Demo graphic variant, so the cards do not look identical. */
  graphic: 0 | 1 | 2;
  /**
   * Cover photo (Proposed, redesign 17 Dec 2026): Unsplash stock, self-hosted
   * in public/images, decorative (alt ""). Not the client's own imagery [Demo].
   */
  image: string;
  /** Insights post that links back (PRD 6.3.3 related article). */
  relatedPost?: "privacy-first-ai" | "data-quality-first";
};

/** Prototype links go to the heliossolutions.co home page (PRD 2.4 rule 5, C.6.2). */
export const storyHref = "https://www.heliossolutions.co/";

type StoryBase = Omit<Story, "industry" | "client" | "title" | "challenge" | "outcome"> & {
  industry: L2;
  client: L2;
  title: L2;
  challenge: L2;
  outcome: StoryOutcomeBase;
};

/** Swedish, Norwegian and Danish text is merged in from nordic-langs.ts. */
const baseStories: StoryBase[] = [
  {
    id: 1,
    image: "/images/doctorphone.jpg",
    industry: { en: "Healthcare", fi: "Terveydenhuolto" },
    client: {
      en: "Nordic healthcare provider [Demo]",
      fi: "Pohjoismainen terveydenhuollon toimija [Demo]",
    },
    title: {
      en: "Patients open their own records with a Nordic e-ID login",
      fi: "Potilaat avaavat omat tietonsa pohjoismaisella e-tunnistautumisella",
    },
    challenge: {
      en: "Patients needed safe access to their own records without one more password to remember.",
      fi: "Potilaat tarvitsivat turvallisen pääsyn omiin tietoihinsa ilman uutta salasanaa.",
    },
    outcome: {
      kind: "metric",
      figure: "XX %",
      label: {
        en: "of patients log in with e-ID",
        fi: "potilaista kirjautuu e-tunnistautumisella",
      },
    },
    tech: ["[Tech]", "[Tech]", "[Tech]"],
    graphic: 0,
    relatedPost: "privacy-first-ai",
  },
  {
    id: 2,
    image: "/images/laptopphone.jpg",
    industry: { en: "Health technology", fi: "Terveysteknologia" },
    client: {
      en: "European health technology company [Demo]",
      fi: "Eurooppalainen terveysteknologiayritys [Demo]",
    },
    title: {
      en: "Home readings reach care teams between visits",
      fi: "Kotimittaukset tavoittavat hoitotiimin käyntien välillä",
    },
    challenge: {
      en: "Care teams needed readings from home devices in one place, close to real time.",
      fi: "Hoitotiimit tarvitsivat kotilaitteiden mittaukset yhteen paikkaan lähes reaaliajassa.",
    },
    outcome: {
      kind: "text",
      text: {
        en: "One view of home readings for every care team.",
        fi: "Yksi näkymä kotimittauksiin jokaiselle hoitotiimille.",
      },
    },
    tech: ["[Tech]", "[Tech]", "[Tech]"],
    graphic: 1,
  },
  {
    id: 3,
    image: "/images/laptopcharts.jpg",
    industry: { en: "Data and analytics", fi: "Data ja analytiikka" },
    client: { en: "Nordic services company [Demo]", fi: "Pohjoismainen palveluyritys [Demo]" },
    title: {
      en: "One reporting view replaces a stack of spreadsheets",
      fi: "Yksi raportointinäkymä korvaa kasan taulukoita",
    },
    challenge: {
      en: "Managers spent days each month merging reports from separate systems.",
      fi: "Esihenkilöt käyttivät joka kuukausi päiviä raporttien yhdistämiseen eri järjestelmistä.",
    },
    outcome: {
      kind: "text",
      text: {
        en: "Monthly figures in one place, refreshed without manual work.",
        fi: "Kuukauden luvut yhdessä paikassa, päivittyvät ilman käsityötä.",
      },
    },
    tech: ["[Tech]", "[Tech]"],
    graphic: 2,
  },
  {
    id: 4,
    image: "/images/engineerlab.jpg",
    industry: { en: "Manufacturing", fi: "Valmistava teollisuus" },
    client: {
      en: "Finnish industrial manufacturer [Demo]",
      fi: "Suomalainen teollisuusvalmistaja [Demo]",
    },
    title: {
      en: "Machine data warns of faults before a CNC line stops",
      fi: "Konedata varoittaa vioista ennen kuin CNC-linja pysähtyy",
    },
    challenge: {
      en: "Unplanned stops on CNC machines were only found after they had happened.",
      fi: "CNC-koneiden suunnittelemattomat pysähdykset huomattiin vasta jälkikäteen.",
    },
    outcome: {
      kind: "metric",
      figure: "XX %",
      label: { en: "fewer unplanned stops", fi: "vähemmän suunnittelemattomia pysähdyksiä" },
    },
    tech: ["[Tech]", "[Tech]", "[Tech]", "[Tech]"],
    graphic: 1,
    relatedPost: "data-quality-first",
  },
  {
    id: 5,
    image: "/images/truckroad.jpg",
    industry: { en: "Logistics", fi: "Logistiikka" },
    client: { en: "European fleet operator [Demo]", fi: "Eurooppalainen kalustoyhtiö [Demo]" },
    title: {
      en: "A long-term team keeps a fleet platform growing across countries",
      fi: "Pitkäaikainen tiimi kehittää kalustoalustaa useassa maassa",
    },
    challenge: {
      en: "A telematics platform needed steady development across several markets.",
      fi: "Telematiikka-alusta tarvitsi tasaista kehitystä usealla markkinalla.",
    },
    outcome: {
      kind: "text",
      text: {
        en: "A stable team and release rhythm over many years.",
        fi: "Vakaa tiimi ja julkaisurytmi vuosien ajan.",
      },
    },
    tech: ["[Tech]", "[Tech]"],
    graphic: 0,
  },
];

export const stories: Story[] = baseStories.map((st) => {
  const t = storyText[st.id];
  const add = (base: L2, k: "industry" | "client" | "title" | "challenge" | "outcome"): L => ({ ...base, sv: t.sv[k], nb: t.nb[k], da: t.da[k] });
  return {
    ...st,
    industry: add(st.industry, "industry"),
    client: add(st.client, "client"),
    title: add(st.title, "title"),
    challenge: add(st.challenge, "challenge"),
    outcome:
      st.outcome.kind === "metric"
        ? { kind: "metric", figure: st.outcome.figure, label: add(st.outcome.label, "outcome") }
        : { kind: "text", text: add(st.outcome.text, "outcome") },
  };
});

/** Home shows stories 1, 2 and 4 by default (PRD 6.3.5) [Verify with owner]. */
export const homeStoryIds: Story["id"][] = [1, 2, 4];

export const referenceUi: Record<
  Locale,
  {
    outcome: string;
    techLabel: string;
    disclosure: string;
    attribution: string;
    linkLabel: string;
    linkHidden: string;
    relatedArticle: string;
  }
> = {
  en: {
    outcome: "Outcome",
    techLabel: "Technology",
    disclosure: "Client name withheld",
    attribution: "Delivered by Helios",
    linkLabel: "Read the full story on heliossolutions.co",
    linkHidden: "(opens heliossolutions.co)",
    relatedArticle: "Related article:",
  },
  fi: {
    outcome: "Tulos",
    techLabel: "Teknologia",
    disclosure: "Asiakkaan nimi ei ole julkinen",
    attribution: "Toteutus: Helios",
    linkLabel: "Lue koko tarina sivustolla heliossolutions.co (englanniksi)",
    linkHidden: "(avaa sivuston heliossolutions.co)",
    relatedArticle: "Aiheeseen liittyvä artikkeli:",
  },
  sv: {
    outcome: "Resultat",
    techLabel: "Teknik",
    disclosure: "Kundens namn är inte offentligt",
    attribution: "Levererat av Helios",
    linkLabel: "Läs hela berättelsen på heliossolutions.co (på engelska)",
    linkHidden: "(öppnar heliossolutions.co)",
    relatedArticle: "Relaterad artikel:",
  },
  nb: {
    outcome: "Resultat",
    techLabel: "Teknologi",
    disclosure: "Kundens navn er ikke offentlig",
    attribution: "Levert av Helios",
    linkLabel: "Les hele historien på heliossolutions.co (på engelsk)",
    linkHidden: "(åpner heliossolutions.co)",
    relatedArticle: "Relatert artikkel:",
  },
  da: {
    outcome: "Resultat",
    techLabel: "Teknologi",
    disclosure: "Kundens navn er ikke offentligt",
    attribution: "Leveret af Helios",
    linkLabel: "Læs hele historien på heliossolutions.co (på engelsk)",
    linkHidden: "(åbner heliossolutions.co)",
    relatedArticle: "Relateret artikel:",
  },
};
