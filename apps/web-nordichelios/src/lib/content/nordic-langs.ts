/*
 * Swedish, Norwegian (Bokmål) and Danish text for the Insights posts, the
 * Insights UI and the reference stories. Merged into insights.ts and
 * references.ts. Same claims as the English source, including its [Demo]
 * and [Verify] markers. Needs native review before launch. Article bodies
 * stay English on these pages (marked lang="en"), as on the Finnish pages.
 */

export type NordicLocale = "sv" | "nb" | "da";

export type PostText = { slug: string; topic: string; title: string; standfirst: string; readingTime: string; takeaways: string[] };

export const postText: Record<"privacy-first-ai" | "ai-native-development" | "data-quality-first", Record<NordicLocale, PostText>> = {
  "privacy-first-ai": {
    sv: {
      slug: "integritet-forst-ai-nordisk-halsa-och-offentlig-sektor",
      topic: "Integritet och AI",
      title: "Integritet först: AI för nordisk hälso- och sjukvård och offentlig sektor",
      standfirst: "Inom vård och offentlig sektor förtjänar AI sin plats bara om människor kan lita på vad som händer med deras data. Så designar du för det från första sprinten.",
      readingTime: "Lästid X min",
      takeaways: [
        "Bygg in integritet i arkitekturen från början, i stället för när en tillsynsmyndighet frågar.",
        "Ge varje AI-användning en namngiven ägare, följ upp snedvridning och håll besluten spårbara.",
        "Låt känsliga data stanna där de finns: federerad inlärning och lokal behandling minskar exponeringen.",
        "Gör distansteamets åtkomst till känsliga data tydlig, loggad och granskad [Verify: leveranssätt].",
      ],
    },
    nb: {
      slug: "personvern-forst-ai-nordisk-helse-og-offentlig-sektor",
      topic: "Personvern og AI",
      title: "Personvern først: AI for nordisk helse og offentlig sektor",
      standfirst: "I helse og offentlig sektor fortjener AI plassen sin bare hvis folk kan stole på hva som skjer med dataene deres. Slik designer du for det fra første sprint.",
      readingTime: "Lesetid X min",
      takeaways: [
        "Bygg personvern inn i arkitekturen fra starten, i stedet for når en tilsynsmyndighet spør.",
        "Gi hver AI-bruk en navngitt eier, følg med på skjevheter og hold beslutningene sporbare.",
        "La sensitive data bli der de er: føderert læring og lokal behandling reduserer eksponeringen.",
        "Gjør fjernteamets tilgang til sensitive data tydelig, logget og kontrollert [Verify: leveransemåte].",
      ],
    },
    da: {
      slug: "privatliv-forst-ai-nordisk-sundhed-og-offentlig-sektor",
      topic: "Privatliv og AI",
      title: "Privatliv først: AI til nordisk sundhed og offentlig sektor",
      standfirst: "I sundhed og offentlig sektor fortjener AI kun sin plads, hvis folk kan stole på, hvad der sker med deres data. Sådan designer du til det fra første sprint.",
      readingTime: "Læsetid X min",
      takeaways: [
        "Byg privatliv ind i arkitekturen fra starten, i stedet for når en myndighed spørger.",
        "Giv hver AI-anvendelse en navngiven ejer, hold øje med skævheder og gør beslutninger sporbare.",
        "Lad følsomme data blive, hvor de er: fødereret læring og lokal behandling mindsker eksponeringen.",
        "Gør fjernteamets adgang til følsomme data tydelig, logget og gennemgået [Verify: leveranceform].",
      ],
    },
  },
  "ai-native-development": {
    sv: {
      slug: "ai-nativ-utveckling-nordisk-ledare-och-distansteam",
      topic: "Leveransmodell",
      title: "AI-nativ utveckling med en nordisk ledare och ett distansteam",
      standfirst: "AI-verktyg ändrar hur kod skrivs. De ändrar inte vem som ansvarar för den. Vad det betyder när din ledare sitter i Norden och ditt team i Indien.",
      readingTime: "Lästid X min",
      takeaways: [
        "AI-nativ betyder att AI är en del av varje steg i arbetet, inte ett tillägg för att skriva kod snabbare.",
        "Den nordiska ledaren äger syftet: vad som ska byggas, varför och hur ett bra resultat ser ut.",
        "Granskning, testning och säkerhetskontroller blir viktigare, inte mindre viktiga, när kod genereras.",
        "Börja med ett team, ett arbetsflöde och ett tydligt mått innan du skalar upp.",
      ],
    },
    nb: {
      slug: "ai-nativ-utvikling-nordisk-leder-og-fjernteam",
      topic: "Leveransemodell",
      title: "AI-nativ utvikling med en nordisk leder og et fjernteam",
      standfirst: "AI-verktøy endrer hvordan kode skrives. De endrer ikke hvem som har ansvaret for den. Hva det betyr når lederen din sitter i Norden og teamet i India.",
      readingTime: "Lesetid X min",
      takeaways: [
        "AI-nativ betyr at AI er en del av hvert steg i arbeidet, ikke et tillegg for å skrive kode raskere.",
        "Den nordiske lederen eier hensikten: hva som skal bygges, hvorfor og hvordan godt ser ut.",
        "Gjennomgang, testing og sikkerhetssjekker betyr mer, ikke mindre, når kode genereres.",
        "Start med ett team, én arbeidsflyt og et tydelig mål før du skalerer.",
      ],
    },
    da: {
      slug: "ai-nativ-udvikling-nordisk-leder-og-fjernteam",
      topic: "Leverancemodel",
      title: "AI-nativ udvikling med en nordisk leder og et fjernteam",
      standfirst: "AI-værktøjer ændrer, hvordan kode skrives. De ændrer ikke, hvem der har ansvaret for den. Hvad det betyder, når din leder sidder i Norden og dit team i Indien.",
      readingTime: "Læsetid X min",
      takeaways: [
        "AI-nativ betyder, at AI er en del af hvert trin i arbejdet, ikke et tilføjelsesværktøj til at skrive kode hurtigere.",
        "Den nordiske leder ejer formålet: hvad der skal bygges, hvorfor, og hvordan godt ser ud.",
        "Review, test og sikkerhedstjek betyder mere, ikke mindre, når kode genereres.",
        "Start med ét team, ét arbejdsflow og ét klart mål, før du skalerer.",
      ],
    },
  },
  "data-quality-first": {
    sv: {
      slug: "datakvalitet-forst-industriell-data-redo-for-ai",
      topic: "Data och AI",
      title: "Datakvalitet först: så blir finsk industridata redo för AI",
      standfirst: "De flesta industriella AI-projekt fastnar på datan, inte på modellen. En praktisk arbetsordning för maskindata, ägarskap och kvalitetskontroller.",
      readingTime: "Lästid X min",
      takeaways: [
        "En modell är bara så pålitlig som den data den lär sig av.",
        "Kontrollera noggrannhet, fullständighet, konsekvens, aktualitet och unikhet före träning.",
        "Kom överens om vem som äger varje källa till maskindata [Verify: nordisk vinkel, inte i källan].",
        "Låt människor vara kvar i loopen: mänsklig granskning fångar det som automatiska kontroller missar.",
      ],
    },
    nb: {
      slug: "datakvalitet-forst-industridata-klar-for-ai",
      topic: "Data og AI",
      title: "Datakvalitet først: slik blir finske industridata klare for AI",
      standfirst: "De fleste industrielle AI-prosjekter stopper opp på dataene, ikke modellen. En praktisk rekkefølge for maskindata, eierskap og kvalitetskontroller.",
      readingTime: "Lesetid X min",
      takeaways: [
        "En modell er bare så pålitelig som dataene den lærer av.",
        "Sjekk nøyaktighet, fullstendighet, konsistens, aktualitet og unikhet før trening.",
        "Avtal hvem som eier hver kilde til maskindata [Verify: nordisk vinkel, ikke i kilden].",
        "Hold mennesker i loopen: menneskelig gjennomgang fanger det automatiske kontroller går glipp av.",
      ],
    },
    da: {
      slug: "datakvalitet-forst-industridata-klar-til-ai",
      topic: "Data og AI",
      title: "Datakvalitet først: sådan bliver finske industridata klar til AI",
      standfirst: "De fleste industrielle AI-projekter går i stå på data, ikke på modellen. En praktisk rækkefølge for maskindata, ejerskab og kvalitetstjek.",
      readingTime: "Læsetid X min",
      takeaways: [
        "En model er kun så pålidelig som de data, den lærer af.",
        "Tjek nøjagtighed, fuldstændighed, konsistens, aktualitet og unikhed før træning.",
        "Aftal, hvem der ejer hver kilde til maskindata [Verify: nordisk vinkel, ikke i kilden].",
        "Hold mennesker med i processen: menneskelig gennemgang fanger det, automatiske tjek overser.",
      ],
    },
  },
};

export type InsightsUi = {
  title: string;
  intro: string;
  allInsights: string;
  date: string;
  byline: string;
  author: string;
  authorNote: string;
  adaptedFrom: string;
  inEnglish: string;
  opensSite: string;
  toc: string;
  inBrief: string;
  sources: string;
  sourcePublisher: string;
  relatedReference: string;
  fiNote: string;
  breadcrumb: string;
  home: string;
};

export const insightsUiNordic: Record<NordicLocale, InsightsUi> = {
  sv: {
    title: "Artiklar",
    intro: "Hur vi tänker kring mjukvaruteam, data och AI, skrivet för nordiska företag. Varje artikel bygger på en artikel från Helios Solutions.",
    allInsights: "Alla artiklar",
    date: "ÅÅÅÅ-MM-DD",
    byline: "Granskad av Nordic Helios redaktion",
    author: "Nordic Helios redaktion",
    authorNote: "Artiklarna bygger på artiklar från Helios Solutions, anpassade för nordiska läsare och granskade av vår redaktion före publicering. [Demo]",
    adaptedFrom: "Anpassad från Helios Solutions:",
    inEnglish: "(på engelska)",
    opensSite: "(öppnar heliossolutions.co)",
    toc: "På den här sidan",
    inBrief: "I korthet",
    sources: "Källor",
    sourcePublisher: "Helios Solutions",
    relatedReference: "Relaterad referens",
    fiNote: "Svensk text kommer. Nedan finns artikeln på engelska.",
    breadcrumb: "Brödsmulor",
    home: "Start",
  },
  nb: {
    title: "Artikler",
    intro: "Hvordan vi tenker om programvareteam, data og AI, skrevet for nordiske bedrifter. Hver artikkel bygger på en artikkel fra Helios Solutions.",
    allInsights: "Alle artikler",
    date: "DD.MM.ÅÅÅÅ",
    byline: "Gjennomgått av Nordic Helios-redaksjonen",
    author: "Nordic Helios-redaksjonen",
    authorNote: "Artiklene bygger på artikler fra Helios Solutions, tilpasset nordiske lesere og gjennomgått av redaksjonen vår før publisering. [Demo]",
    adaptedFrom: "Tilpasset fra Helios Solutions:",
    inEnglish: "(på engelsk)",
    opensSite: "(åpner heliossolutions.co)",
    toc: "På denne siden",
    inBrief: "Kort fortalt",
    sources: "Kilder",
    sourcePublisher: "Helios Solutions",
    relatedReference: "Relatert referanse",
    fiNote: "Norsk tekst kommer. Nedenfor er artikkelen på engelsk.",
    breadcrumb: "Brødsmuler",
    home: "Forside",
  },
  da: {
    title: "Artikler",
    intro: "Hvordan vi tænker om softwareteams, data og AI, skrevet til nordiske virksomheder. Hver artikel bygger på en artikel fra Helios Solutions.",
    allInsights: "Alle artikler",
    date: "DD.MM.ÅÅÅÅ",
    byline: "Gennemgået af Nordic Helios' redaktion",
    author: "Nordic Helios' redaktion",
    authorNote: "Artiklerne bygger på artikler fra Helios Solutions, tilpasset nordiske læsere og gennemgået af vores redaktion før udgivelse. [Demo]",
    adaptedFrom: "Tilpasset fra Helios Solutions:",
    inEnglish: "(på engelsk)",
    opensSite: "(åbner heliossolutions.co)",
    toc: "På denne side",
    inBrief: "Kort fortalt",
    sources: "Kilder",
    sourcePublisher: "Helios Solutions",
    relatedReference: "Relateret reference",
    fiNote: "Dansk tekst er på vej. Nedenfor er artiklen på engelsk.",
    breadcrumb: "Brødkrumme",
    home: "Forside",
  },
};

export type StoryText = { industry: string; client: string; title: string; challenge: string; outcome: string };

/** Per story id: the outcome is the metric label or the outcome text, whichever the story uses. */
export const storyText: Record<1 | 2 | 3 | 4 | 5, Record<NordicLocale, StoryText>> = {
  1: {
    sv: { industry: "Hälso- och sjukvård", client: "Nordisk vårdgivare [Demo]", title: "Patienter öppnar sin egen journal med nordisk e-legitimation", challenge: "Patienterna behövde säker åtkomst till sin egen journal utan ännu ett lösenord att komma ihåg.", outcome: "av patienterna loggar in med e-legitimation" },
    nb: { industry: "Helse", client: "Nordisk helseaktør [Demo]", title: "Pasienter åpner sin egen journal med nordisk e-ID", challenge: "Pasientene trengte trygg tilgang til sin egen journal uten enda et passord å huske.", outcome: "av pasientene logger inn med e-ID" },
    da: { industry: "Sundhed", client: "Nordisk sundhedsaktør [Demo]", title: "Patienter åbner deres egen journal med nordisk e-ID", challenge: "Patienterne havde brug for sikker adgang til deres egen journal uden endnu en adgangskode at huske.", outcome: "af patienterne logger ind med e-ID" },
  },
  2: {
    sv: { industry: "Hälsoteknik", client: "Europeiskt hälsoteknikföretag [Demo]", title: "Mätvärden hemifrån når vårdteamen mellan besöken", challenge: "Vårdteamen behövde mätvärden från enheter i hemmet på ett ställe, nära realtid.", outcome: "En vy över mätvärden hemifrån för varje vårdteam." },
    nb: { industry: "Helseteknologi", client: "Europeisk helseteknologiselskap [Demo]", title: "Målinger hjemmefra når helseteamene mellom besøkene", challenge: "Helseteamene trengte målinger fra enheter i hjemmet på ett sted, nær sanntid.", outcome: "Én oversikt over målinger hjemmefra for hvert helseteam." },
    da: { industry: "Sundhedsteknologi", client: "Europæisk sundhedsteknologivirksomhed [Demo]", title: "Målinger hjemmefra når plejeteamene mellem besøgene", challenge: "Plejeteamene havde brug for målinger fra udstyr i hjemmet ét sted, tæt på realtid.", outcome: "Ét overblik over målinger hjemmefra for hvert plejeteam." },
  },
  3: {
    sv: { industry: "Data och analys", client: "Nordiskt tjänsteföretag [Demo]", title: "En rapportvy ersätter en hög med kalkylblad", challenge: "Chefer lade dagar varje månad på att slå ihop rapporter från separata system.", outcome: "Månadens siffror på ett ställe, uppdaterade utan manuellt arbete." },
    nb: { industry: "Data og analyse", client: "Nordisk tjenesteselskap [Demo]", title: "Én rapportvisning erstatter en bunke regneark", challenge: "Ledere brukte dager hver måned på å slå sammen rapporter fra separate systemer.", outcome: "Månedens tall på ett sted, oppdatert uten manuelt arbeid." },
    da: { industry: "Data og analyse", client: "Nordisk servicevirksomhed [Demo]", title: "Én rapportvisning erstatter en bunke regneark", challenge: "Ledere brugte dage hver måned på at samle rapporter fra separate systemer.", outcome: "Månedens tal ét sted, opdateret uden manuelt arbejde." },
  },
  4: {
    sv: { industry: "Tillverkning", client: "Finsk industritillverkare [Demo]", title: "Maskindata varnar för fel innan en CNC-linje stannar", challenge: "Oplanerade stopp på CNC-maskiner upptäcktes först när de redan hade skett.", outcome: "färre oplanerade stopp" },
    nb: { industry: "Industri", client: "Finsk industriprodusent [Demo]", title: "Maskindata varsler om feil før en CNC-linje stopper", challenge: "Uplanlagte stopp på CNC-maskiner ble først oppdaget etter at de hadde skjedd.", outcome: "færre uplanlagte stopp" },
    da: { industry: "Produktion", client: "Finsk industriproducent [Demo]", title: "Maskindata advarer om fejl, før en CNC-linje stopper", challenge: "Uplanlagte stop på CNC-maskiner blev først opdaget, efter de var sket.", outcome: "færre uplanlagte stop" },
  },
  5: {
    sv: { industry: "Logistik", client: "Europeisk flottoperatör [Demo]", title: "Ett långsiktigt team får en flottplattform att växa i flera länder", challenge: "En telematikplattform behövde stadig utveckling på flera marknader.", outcome: "Ett stabilt team och en jämn releaserytm under många år." },
    nb: { industry: "Logistikk", client: "Europeisk flåteoperatør [Demo]", title: "Et langsiktig team får en flåteplattform til å vokse i flere land", challenge: "En telematikkplattform trengte jevn utvikling i flere markeder.", outcome: "Et stabilt team og en jevn releaserytme over mange år." },
    da: { industry: "Logistik", client: "Europæisk flådeoperatør [Demo]", title: "Et langsigtet team får en flådeplatform til at vokse i flere lande", challenge: "En telematikplatform havde brug for stabil udvikling på flere markeder.", outcome: "Et stabilt team og en fast udgivelsesrytme over mange år." },
  },
};
