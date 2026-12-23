import type { HeroCard } from "@/components/blocks/hero";
import type { ProofItem } from "@/components/blocks/proof-strip";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/lib/routes";

/*
 * Home page copy. Source: the Nordic SEO/GEO/AEO content file (December 2026,
 * file 04), which replaces the prototype copy (PRD 8.6). Figures come from
 * the group facts sheet: 200+ engineers and specialists, teams in 3 weeks,
 * European clients since 2008, 12 countries served, Tampere office.
 * Finnish, Swedish, Norwegian and Danish need a native review before launch.
 */

type Card = { title: string; text: string; link: string };

export type HomeCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  /** Set when the answer is English on a Finnish page. */
  answerLang?: "en";
  primary: string;
  secondary: string;
  /** Tag in the hero announcement pill; the label is the newest post title. */
  pillTag: string;
  /** Hero "your team" sketch (Proposed, redesign). Figures are [Demo]. */
  heroCard: HeroCard;
  /** Label over the role chips in the dedicated-team card. */
  rolesTitle: string;
  /** Tag on the AI card: the AI & data page is P2. */
  aiTag: string;
  proofTitle: string;
  proof: ProofItem[];
  intentsTitle: string;
  teamCard: Card;
  consultingCard: Card;
  aiStrip: { title: string; text: string };
  /** Link label from the AI card to the AI services page. */
  aiLink: string;
  consultingTitle: string;
  consultingIntro: string;
  consultingGroups: { title: string; items: string[] }[];
  howTitle: string;
  howIntro: string;
  howSteps: { title: string; text: string }[];
  leadBlock: { title: string; text: string };
  referencesTitle: string;
  referencesIntro: string;
  allReferences: string;
  insightsTitle: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
  closingTitle: string;
  closingText: string;
  closingButton: string;
};

const enProof: ProofItem[] = [
  { figure: "200+", label: "engineers and specialists in the Helios Group", highlight: true },
  { figure: "3 weeks", label: "from first meeting to a working team" },
  { figure: "18 years", label: "serving European clients, since 2008" },
  {
    figure: "12",
    label: "countries served,",
    link: { href: pages.references.en, label: "see references" },
  },
];
const fiProof: ProofItem[] = [
  { figure: "200+", label: "insinööriä ja asiantuntijaa Helios-konsernissa", highlight: true },
  { figure: "3 viikkoa", label: "ensitapaamisesta toimivaan tiimiin" },
  { figure: "18 vuotta", label: "eurooppalaisten asiakkaiden kanssa, vuodesta 2008" },
  {
    figure: "12",
    label: "maata,",
    link: { href: pages.references.fi, label: "katso referenssit" },
  },
];
const svProof: ProofItem[] = [
  { figure: "200+", label: "ingenjörer och specialister i Helios-koncernen", highlight: true },
  { figure: "3 veckor", label: "från första mötet till ett team som levererar" },
  { figure: "18 år", label: "med europeiska kunder, sedan 2008" },
  {
    figure: "12",
    label: "länder,",
    link: { href: pages.references.sv, label: "se referenser" },
  },
];
const nbProof: ProofItem[] = [
  { figure: "200+", label: "ingeniører og spesialister i Helios-konsernet", highlight: true },
  { figure: "3 uker", label: "fra første møte til et team som leverer" },
  { figure: "18 år", label: "med europeiske kunder, siden 2008" },
  {
    figure: "12",
    label: "land,",
    link: { href: pages.references.nb, label: "se referanser" },
  },
];
const daProof: ProofItem[] = [
  { figure: "200+", label: "ingeniører og specialister i Helios-koncernen", highlight: true },
  { figure: "3 uger", label: "fra første møde til et team, der leverer" },
  { figure: "18 år", label: "med europæiske kunder, siden 2008" },
  {
    figure: "12",
    label: "lande,",
    link: { href: pages.references.da, label: "se referencer" },
  },
];

const roles = {
  en: ["Backend", "Frontend", "Mobile", "Tester", "DevOps"],
  fi: ["Backend", "Frontend", "Mobiili", "Testaus", "DevOps"],
  sv: ["Backend", "Frontend", "Mobil", "Test", "DevOps"],
  nb: ["Backend", "Frontend", "Mobil", "Test", "DevOps"],
  da: ["Backend", "Frontend", "Mobil", "Test", "DevOps"],
};

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    metaTitle: "Nordic Helios | Software Development and AI Teams, Tampere",
    metaDescription:
      "A Tampere software house with Nordic technical leadership and an engineering team you choose. Software, AI and data for Nordic companies. Start in 3 weeks.",
    h1: "Nordic leadership. Your own team. Up and running in three weeks.",
    answer:
      "Nordic Helios is a software house in Tampere, Finland, with roots in India. A Nordic technical architect and project manager lead an engineering team that you choose yourself. We build software, AI and data solutions for companies in Finland, Sweden, Norway and Denmark. Nordic Helios is part of the Helios Group, founded in 2006.",
    primary: "Build your team",
    secondary: "Talk to a tech consultant",
    pillTag: "New insight",
    heroCard: {
      title: "Your team",
      status: "Ready in 3 weeks",
      leadRole: "Your Nordic lead",
      leadText: "Technical architect and project manager",
      teamRole: "Remote team in India, chosen by you",
      roles: roles.en,
      centre: "Nordic Helios",
      places: { fi: "Finland", in: "India" },
    },
    rolesTitle: "Roles you can add",
    aiTag: "AI services",
    proofTitle: "Nordic Helios in numbers",
    proof: enProof,
    intentsTitle: "What do you need?",
    teamCard: {
      title: "A dedicated software team",
      text: "Developers, testers, designers and DevOps engineers who join your sprints, led by a Nordic technical architect and project manager. Scale up or down per sprint.",
      link: "Build your team",
    },
    consultingCard: {
      title: "Tech consulting",
      text: "An architect who helps you choose the right technology for your stage, budget and goals, whether you want to reach the market faster or lower your IT costs.",
      link: "See consulting topics",
    },
    aiStrip: {
      title: "AI that does real work in your business",
      text: "AI audits, AI integration with the systems you already run, AI features for your software, and custom AI solutions and agents. GDPR and the EU AI Act built in from the start.",
    },
    aiLink: "See AI services",
    consultingTitle: "Tech consulting: choosing the right technology",
    consultingIntro: "We help you choose technologies that suit your stage, budget and goals.",
    consultingGroups: [
      {
        title: "Reach the market faster",
        items: ["Backend-as-a-service", "Low-code and no-code development", "Integration with third-party tools and platforms"],
      },
      {
        title: "Lower your IT costs",
        items: ["Migration from a monolith to serverless or microservices", "DevOps services", "CI/CD for your platform or product"],
      },
    ],
    howTitle: "How the hybrid model works",
    howIntro:
      "Outsourcing often fails on communication, culture and quality. That is why a Nordic technical lead always sits between you and the team. The Helios Group has worked this way with European clients since 2008.",
    howSteps: [
      {
        title: "A Nordic technical architect and project manager",
        text: "Your single point of contact. Owns architecture, quality and planning, in your language and time zone.",
      },
      {
        title: "A remote team you choose",
        text: "You meet the developers, testers and designers before they join. They work in your tools and your sprints.",
      },
      {
        title: "Ready in three weeks",
        text: "After the first meeting you get a team proposal. If it fits, the team starts within three weeks.",
      },
    ],
    leadBlock: {
      title: "Your Nordic lead",
      text: "One person owns architecture, quality and planning, speaks your language and works in your time zone. You meet them in the first call.",
    },
    referencesTitle: "References",
    referencesIntro: "Work delivered by Helios teams. Full stories live on heliossolutions.co; clients are not named until they agree.",
    allReferences: "See all references",
    insightsTitle: "Insights",
    faqTitle: "Questions buyers ask",
    faq: [
      {
        q: "What is Nordic Helios?",
        a: "Nordic Helios is a software development company in Tampere, Finland, and part of the Helios Group. A Nordic technical architect and project manager lead a remote engineering team in India that the client chooses. It serves companies in Finland, Sweden, Norway and Denmark.",
      },
      {
        q: "How quickly can a team start?",
        a: "A Nordic Helios team can start within three weeks of the first meeting. You choose the roles, meet the candidates and approve the team.",
      },
      {
        q: "Where does the engineering team work?",
        a: "The team works from the Helios Group's engineering centre in Vadodara, India. India is 2.5 hours ahead of Finland in summer and 3.5 hours in winter, and 3.5 to 4.5 hours ahead of Sweden, Norway and Denmark. Working days overlap every morning and early afternoon.",
      },
      {
        q: "What AI services does Nordic Helios offer?",
        a: "Nordic Helios runs AI audits, integrates AI with the systems you already use, adds AI features to existing software and builds custom AI solutions such as assistants and AI agents. GDPR and the EU AI Act are part of the design from the first sprint.",
      },
      {
        q: "Which roles can I add to my team?",
        a: "Business analysts, UI/UX designers, technical architects, backend, frontend, full-stack and mobile developers, testers and DevOps engineers.",
      },
      {
        q: "How do you handle GDPR and data protection?",
        a: "We design for privacy from the start: data minimisation, clear access rights, logging and, where needed, hosting inside the EU or your own cloud.",
      },
      {
        q: "What is the hybrid model?",
        a: "A Nordic technical architect and project manager lead a remote team in India that you choose. The model is how Nordic Helios closes the cultural, communication and quality gaps that often come with remote development.",
      },
      {
        q: "What does your tech consulting cover?",
        a: "Choosing technologies that fit your needs. For a faster go-to-market: backend-as-a-service, low-code and no-code development, and third-party integrations. For lower IT costs: moving from a monolith to serverless or microservices, DevOps services and CI/CD.",
      },
    ],
    closingTitle: "We are just next door",
    closingText: "Let's meet in Tampere or online and talk about your IT needs.",
    closingButton: "Book a call",
  },
  fi: {
    metaTitle: "Nordic Helios | Ohjelmistokehitys ja tekoäly, Tampere",
    metaDescription:
      "Tamperelainen ohjelmistotalo: pohjoismainen tekninen johto ja kehitystiimi, jonka valitset itse. Ohjelmistot, tekoäly ja data. Tiimi aloittaa 3 viikossa.",
    h1: "Pohjoismainen johto. Oma tiimisi. Käynnissä kolmessa viikossa.",
    answer:
      "Nordic Helios on tamperelainen ohjelmistotalo, jonka juuret ovat Intiassa. Pohjoismainen tekninen arkkitehti ja projektipäällikkö johtavat kehitystiimiä, jonka valitset itse. Rakennamme ohjelmistoja, tekoälyä ja dataratkaisuja yrityksille Suomessa, Ruotsissa, Norjassa ja Tanskassa. Nordic Helios on osa vuonna 2006 perustettua Helios-konsernia.",
    primary: "Kokoa tiimisi",
    secondary: "Puhu teknisen konsultin kanssa",
    pillTag: "Uusi artikkeli",
    heroCard: {
      title: "Tiimisi",
      status: "Valmis 3 viikossa",
      leadRole: "Pohjoismainen vetäjäsi",
      leadText: "Tekninen arkkitehti ja projektipäällikkö",
      teamRole: "Valitsemasi etätiimi Intiassa",
      roles: roles.fi,
      centre: "Nordic Helios",
      places: { fi: "Suomi", in: "Intia" },
    },
    rolesTitle: "Roolit, jotka voit lisätä",
    aiTag: "Tekoälypalvelut",
    proofTitle: "Nordic Helios lukuina",
    proof: fiProof,
    intentsTitle: "Mitä tarvitset?",
    teamCard: {
      title: "Oma ohjelmistotiimi",
      text: "Kehittäjät, testaajat, suunnittelijat ja DevOps-insinöörit liittyvät sprintteihisi, ja heitä johtavat pohjoismainen tekninen arkkitehti ja projektipäällikkö. Kasvata tai pienennä tiimiä sprinteittäin.",
      link: "Kokoa tiimisi",
    },
    consultingCard: {
      title: "Teknologiakonsultointi",
      text: "Arkkitehti, joka auttaa valitsemaan vaiheeseesi, budjettiisi ja tavoitteisiisi sopivan teknologian, halusitpa nopeammin markkinoille tai pienemmät IT-kustannukset.",
      link: "Katso konsultoinnin aiheet",
    },
    aiStrip: {
      title: "Tekoälyä, joka tekee oikeaa työtä yrityksessäsi",
      text: "Tekoälyauditointi, tekoälyn integrointi nykyisiin järjestelmiin, tekoälytoiminnot ohjelmistoosi sekä räätälöidyt tekoälyratkaisut ja agentit. GDPR ja EU:n tekoälysäädös mukana alusta asti.",
    },
    aiLink: "Katso tekoälypalvelut",
    consultingTitle: "Teknologiakonsultointi: oikeat teknologiat tarpeeseesi",
    consultingIntro: "Autamme valitsemaan vaiheeseesi, budjettiisi ja tavoitteisiisi sopivat teknologiat.",
    consultingGroups: [
      {
        title: "Nopeammin markkinoille",
        items: ["Backend palveluna (BaaS)", "Low-code- ja no-code-kehitys", "Integraatiot kolmansien osapuolten työkaluihin ja alustoihin"],
      },
      {
        title: "Pienemmät IT-kustannukset",
        items: ["Siirtymä monoliitista serverless- tai mikropalveluarkkitehtuuriin", "DevOps-palvelut", "CI/CD alustallesi tai tuotteellesi"],
      },
    ],
    howTitle: "Näin hybridimalli toimii",
    howIntro:
      "Ulkoistus epäonnistuu usein viestinnän, kulttuurin ja laadun takia. Siksi sinun ja tiimin välissä on aina pohjoismainen tekninen vetäjä. Helios-konserni on toiminut näin eurooppalaisten asiakkaiden kanssa vuodesta 2008.",
    howSteps: [
      {
        title: "Pohjoismainen tekninen arkkitehti ja projektipäällikkö",
        text: "Yksi yhteyshenkilö, joka vastaa arkkitehtuurista, laadusta ja aikataulusta, sinun kielelläsi ja aikavyöhykkeelläsi.",
      },
      {
        title: "Etätiimi, jonka valitset itse",
        text: "Tapaat kehittäjät, testaajat ja suunnittelijat ennen kuin he aloittavat. He työskentelevät sinun työkaluissasi ja sprinteissäsi.",
      },
      {
        title: "Valmis kolmessa viikossa",
        text: "Ensitapaamisen jälkeen saat tiimiehdotuksen. Jos se sopii, tiimi aloittaa kolmen viikon sisällä.",
      },
    ],
    leadBlock: {
      title: "Pohjoismainen vetäjäsi",
      text: "Yksi henkilö vastaa arkkitehtuurista, laadusta ja aikataulusta, puhuu kieltäsi ja työskentelee aikavyöhykkeelläsi. Tapaat hänet jo ensimmäisessä puhelussa.",
    },
    referencesTitle: "Referenssit",
    referencesIntro: "Helios-tiimien toteuttamia töitä. Koko tarinat ovat sivustolla heliossolutions.co; asiakkaita ei nimetä ilman lupaa.",
    allReferences: "Kaikki referenssit",
    insightsTitle: "Artikkelit",
    faqTitle: "Usein kysyttyä",
    faq: [
      {
        q: "Mikä Nordic Helios on?",
        a: "Nordic Helios on tamperelainen ohjelmistoyritys ja osa Helios-konsernia. Pohjoismainen tekninen arkkitehti ja projektipäällikkö johtavat Intiassa työskentelevää kehitystiimiä, jonka asiakas valitsee itse. Yritys palvelee asiakkaita Suomessa, Ruotsissa, Norjassa ja Tanskassa.",
      },
      {
        q: "Kuinka nopeasti tiimi voi aloittaa?",
        a: "Tiimi voi aloittaa kolmen viikon sisällä ensitapaamisesta. Valitset roolit, tapaat ehdokkaat ja hyväksyt tiimin.",
      },
      {
        q: "Missä kehitystiimi työskentelee?",
        a: "Tiimi työskentelee Helios-konsernin kehityskeskuksessa Vadodarassa, Intiassa. Aikaero Suomeen on 2,5 tuntia kesällä ja 3,5 tuntia talvella, joten työpäivät menevät päällekkäin joka aamupäivä.",
      },
      {
        q: "Mitä tekoälypalveluita Nordic Helios tarjoaa?",
        a: "Nordic Helios tekee tekoälyauditointeja, liittää tekoälyn nykyisiin järjestelmiisi, lisää tekoälytoimintoja olemassa oleviin ohjelmistoihin ja rakentaa räätälöityjä ratkaisuja, kuten avustajia ja tekoälyagentteja. GDPR ja EU:n tekoälysäädös ovat mukana ensimmäisestä sprintistä.",
      },
      {
        q: "Mitä rooleja voin lisätä tiimiini?",
        a: "Liiketoiminta-analyytikoita, UI/UX-suunnittelijoita, teknisiä arkkitehtejä, backend-, frontend-, full-stack- ja mobiilikehittäjiä, testaajia ja DevOps-insinöörejä.",
      },
      {
        q: "Miten huolehditte tietosuojasta?",
        a: "Suunnittelemme yksityisyyden alusta asti: tietojen minimointi, selkeät käyttöoikeudet, lokitus ja tarvittaessa palvelimet EU:ssa tai omassa pilvessäsi.",
      },
      {
        q: "Mikä on hybridimalli?",
        a: "Pohjoismainen tekninen arkkitehti ja projektipäällikkö johtaa valitsemaasi etätiimiä Intiassa. Mallilla Nordic Helios kuroo umpeen etäkehityksen kulttuuriin, viestintään ja laatuun liittyvät kuilut.",
      },
      {
        q: "Mitä teknologiakonsultointi kattaa?",
        a: "Tarpeisiisi sopivien teknologioiden valinnan. Nopeammin markkinoille: backend palveluna, low-code- ja no-code-kehitys sekä integraatiot. Pienemmät IT-kustannukset: siirtymä monoliitista serverless- tai mikropalveluihin, DevOps-palvelut ja CI/CD.",
      },
    ],
    closingTitle: "Olemme lähellä",
    closingText: "Tavataan Tampereella tai verkossa ja keskustellaan IT-tarpeistasi.",
    closingButton: "Varaa puhelu",
  },
  sv: {
    metaTitle: "Nordic Helios | Mjukvaruutveckling och AI-team i Norden",
    metaDescription:
      "Nordisk teknisk ledning och ett utvecklingsteam som du väljer själv. Mjukvara, AI och data för nordiska företag. Teamet kan starta inom tre veckor.",
    h1: "Nordisk ledning. Ditt eget team. Igång på tre veckor.",
    answer:
      "Nordic Helios är ett mjukvaruföretag i Tammerfors, Finland, med rötter i Indien. En nordisk teknisk arkitekt och projektledare leder ett utvecklingsteam som du väljer själv. Vi bygger mjukvara, AI och datalösningar för företag i Sverige, Finland, Norge och Danmark. Nordic Helios är en del av Helios-koncernen, grundad 2006.",
    primary: "Bygg ditt team",
    secondary: "Prata med en teknisk konsult",
    pillTag: "Ny artikel",
    heroCard: {
      title: "Ditt team",
      status: "Klart på 3 veckor",
      leadRole: "Din nordiska ledare",
      leadText: "Teknisk arkitekt och projektledare",
      teamRole: "Team i Indien som du väljer",
      roles: roles.sv,
      centre: "Nordic Helios",
      places: { fi: "Finland", in: "Indien" },
    },
    rolesTitle: "Roller du kan lägga till",
    aiTag: "AI-tjänster",
    proofTitle: "Nordic Helios i siffror",
    proof: svProof,
    intentsTitle: "Vad behöver du?",
    teamCard: {
      title: "Ett dedikerat mjukvaruteam",
      text: "Utvecklare, testare, designers och DevOps-ingenjörer som går in i dina sprintar, ledda av en nordisk teknisk arkitekt och projektledare. Skala upp eller ner per sprint.",
      link: "Bygg ditt team",
    },
    consultingCard: {
      title: "Teknisk rådgivning",
      text: "En arkitekt som hjälper dig att välja rätt teknik för din fas, budget och dina mål, oavsett om du vill snabbare ut på marknaden eller sänka IT-kostnaderna.",
      link: "Se rådgivningsområden",
    },
    aiStrip: {
      title: "AI som gör verklig nytta i ditt företag",
      text: "AI-revision, AI-integration med systemen du redan har, AI-funktioner i din mjukvara och skräddarsydda AI-lösningar och agenter. GDPR och EU:s AI-förordning från start.",
    },
    aiLink: "Se AI-tjänster",
    consultingTitle: "Teknisk rådgivning: rätt teknik för ditt behov",
    consultingIntro: "Vi hjälper dig att välja teknik som passar din fas, budget och dina mål.",
    consultingGroups: [
      {
        title: "Snabbare ut på marknaden",
        items: ["Backend som tjänst (BaaS)", "Low-code- och no-code-utveckling", "Integration med verktyg och plattformar från tredje part"],
      },
      {
        title: "Lägre IT-kostnader",
        items: ["Migrering från monolit till serverless eller mikrotjänster", "DevOps-tjänster", "CI/CD för din plattform eller produkt"],
      },
    ],
    howTitle: "Så fungerar hybridmodellen",
    howIntro:
      "Outsourcing misslyckas ofta på kommunikation, kultur och kvalitet. Därför står det alltid en nordisk teknisk ledare mellan dig och teamet. Helios-koncernen har arbetat så med europeiska kunder sedan 2008.",
    howSteps: [
      {
        title: "En nordisk teknisk arkitekt och projektledare",
        text: "Din enda kontaktperson. Ansvarar för arkitektur, kvalitet och planering, på ditt språk och i din tidszon.",
      },
      {
        title: "Ett team som du väljer",
        text: "Du träffar utvecklarna, testarna och designerna innan de börjar. De arbetar i dina verktyg och dina sprintar.",
      },
      {
        title: "Klart på tre veckor",
        text: "Efter första mötet får du ett teamförslag. Passar det, startar teamet inom tre veckor.",
      },
    ],
    leadBlock: {
      title: "Din nordiska ledare",
      text: "En person ansvarar för arkitektur, kvalitet och planering, talar ditt språk och arbetar i din tidszon. Du träffar hen redan i första samtalet.",
    },
    referencesTitle: "Referenser",
    referencesIntro: "Arbete levererat av Helios-team. Hela berättelserna finns på heliossolutions.co; kunder namnges inte utan godkännande.",
    allReferences: "Alla referenser",
    insightsTitle: "Artiklar",
    faqTitle: "Vanliga frågor",
    faq: [
      {
        q: "Vad är Nordic Helios?",
        a: "Nordic Helios är ett mjukvaruföretag i Tammerfors, Finland, och en del av Helios-koncernen. En nordisk teknisk arkitekt och projektledare leder ett utvecklingsteam i Indien som kunden väljer själv. Företaget arbetar med kunder i Sverige, Finland, Norge och Danmark.",
      },
      {
        q: "Hur snabbt kan ett team starta?",
        a: "Ett team kan starta inom tre veckor efter första mötet. Du väljer roller, träffar kandidaterna och godkänner teamet.",
      },
      {
        q: "Var arbetar utvecklingsteamet?",
        a: "Teamet arbetar från Helios-koncernens utvecklingscenter i Vadodara, Indien. Indien ligger 3,5 timmar före Sverige på sommaren och 4,5 timmar på vintern, så arbetsdagarna överlappar varje förmiddag och tidig eftermiddag.",
      },
      {
        q: "Vilka AI-tjänster erbjuder Nordic Helios?",
        a: "Nordic Helios gör AI-revisioner, integrerar AI med systemen du redan använder, lägger till AI-funktioner i befintlig mjukvara och bygger skräddarsydda lösningar som assistenter och AI-agenter. GDPR och EU:s AI-förordning ingår i designen från första sprinten.",
      },
      {
        q: "Vilka roller kan jag lägga till i mitt team?",
        a: "Affärsanalytiker, UI/UX-designers, tekniska arkitekter, backend-, frontend-, fullstack- och mobilutvecklare, testare och DevOps-ingenjörer.",
      },
      {
        q: "Hur hanterar ni GDPR och dataskydd?",
        a: "Vi bygger in integritet från början: dataminimering, tydliga behörigheter, loggning och vid behov drift inom EU eller i ditt eget moln.",
      },
      {
        q: "Vad är hybridmodellen?",
        a: "En nordisk teknisk arkitekt och projektledare leder ett team i Indien som du väljer. Med modellen täpper Nordic Helios till de luckor i kultur, kommunikation och kvalitet som ofta följer med distansutveckling.",
      },
      {
        q: "Vad omfattar er tekniska rådgivning?",
        a: "Val av teknik som passar ditt behov. Snabbare ut på marknaden: backend som tjänst, low-code- och no-code-utveckling och integrationer. Lägre IT-kostnader: från monolit till serverless eller mikrotjänster, DevOps-tjänster och CI/CD.",
      },
    ],
    closingTitle: "Vi finns nära dig",
    closingText: "Träffa oss i Tammerfors eller online och berätta om dina IT-behov.",
    closingButton: "Boka ett samtal",
  },
  nb: {
    metaTitle: "Nordic Helios | Programvareutvikling og AI-team i Norden",
    metaDescription:
      "Nordisk teknisk ledelse og et utviklingsteam du velger selv. Programvare, AI og data for nordiske bedrifter. Teamet kan starte innen tre uker.",
    h1: "Nordisk ledelse. Ditt eget team. I gang på tre uker.",
    answer:
      "Nordic Helios er et programvareselskap i Tammerfors i Finland, med røtter i India. En nordisk teknisk arkitekt og prosjektleder leder et utviklingsteam som du velger selv. Vi bygger programvare, AI og dataløsninger for bedrifter i Norge, Sverige, Finland og Danmark. Nordic Helios er en del av Helios-konsernet, grunnlagt i 2006.",
    primary: "Bygg teamet ditt",
    secondary: "Snakk med en teknisk rådgiver",
    pillTag: "Ny artikkel",
    heroCard: {
      title: "Teamet ditt",
      status: "Klart på 3 uker",
      leadRole: "Din nordiske leder",
      leadText: "Teknisk arkitekt og prosjektleder",
      teamRole: "Team i India som du velger",
      roles: roles.nb,
      centre: "Nordic Helios",
      places: { fi: "Finland", in: "India" },
    },
    rolesTitle: "Roller du kan legge til",
    aiTag: "AI-tjenester",
    proofTitle: "Nordic Helios i tall",
    proof: nbProof,
    intentsTitle: "Hva trenger du?",
    teamCard: {
      title: "Et dedikert programvareteam",
      text: "Utviklere, testere, designere og DevOps-ingeniører som blir med i sprintene dine, ledet av en nordisk teknisk arkitekt og prosjektleder. Skaler opp eller ned per sprint.",
      link: "Bygg teamet ditt",
    },
    consultingCard: {
      title: "Teknisk rådgivning",
      text: "En arkitekt som hjelper deg å velge riktig teknologi for fasen, budsjettet og målene dine, enten du vil raskere ut i markedet eller ha lavere IT-kostnader.",
      link: "Se rådgivningsområder",
    },
    aiStrip: {
      title: "AI som gjør ekte arbeid i bedriften din",
      text: "AI-revisjon, AI-integrasjon med systemene du allerede har, AI-funksjoner i programvaren din og skreddersydde AI-løsninger og agenter. GDPR og EUs AI-forordning fra start.",
    },
    aiLink: "Se AI-tjenester",
    consultingTitle: "Teknisk rådgivning: riktig teknologi for behovet ditt",
    consultingIntro: "Vi hjelper deg å velge teknologi som passer fasen, budsjettet og målene dine.",
    consultingGroups: [
      {
        title: "Raskere ut i markedet",
        items: ["Backend som tjeneste (BaaS)", "Low-code- og no-code-utvikling", "Integrasjon med verktøy og plattformer fra tredjeparter"],
      },
      {
        title: "Lavere IT-kostnader",
        items: ["Migrering fra monolitt til serverless eller mikrotjenester", "DevOps-tjenester", "CI/CD for plattformen eller produktet ditt"],
      },
    ],
    howTitle: "Slik fungerer hybridmodellen",
    howIntro:
      "Utkontraktering går ofte galt på kommunikasjon, kultur og kvalitet. Derfor står det alltid en nordisk teknisk leder mellom deg og teamet. Helios-konsernet har jobbet slik med europeiske kunder siden 2008.",
    howSteps: [
      {
        title: "En nordisk teknisk arkitekt og prosjektleder",
        text: "Din eneste kontaktperson. Har ansvar for arkitektur, kvalitet og planlegging, på ditt språk og i din tidssone.",
      },
      {
        title: "Et team du velger selv",
        text: "Du møter utviklerne, testerne og designerne før de begynner. De jobber i dine verktøy og dine sprinter.",
      },
      {
        title: "Klart på tre uker",
        text: "Etter første møte får du et teamforslag. Passer det, starter teamet innen tre uker.",
      },
    ],
    leadBlock: {
      title: "Din nordiske leder",
      text: "Én person har ansvar for arkitektur, kvalitet og planlegging, snakker ditt språk og jobber i din tidssone. Du møter vedkommende allerede i første samtale.",
    },
    referencesTitle: "Referanser",
    referencesIntro: "Arbeid levert av Helios-team. Hele historiene finnes på heliossolutions.co; kunder navngis ikke uten samtykke.",
    allReferences: "Alle referanser",
    insightsTitle: "Artikler",
    faqTitle: "Ofte stilte spørsmål",
    faq: [
      {
        q: "Hva er Nordic Helios?",
        a: "Nordic Helios er et programvareselskap i Tammerfors i Finland og en del av Helios-konsernet. En nordisk teknisk arkitekt og prosjektleder leder et utviklingsteam i India som kunden velger selv. Selskapet jobber for bedrifter i Norge, Sverige, Finland og Danmark.",
      },
      {
        q: "Hvor raskt kan et team starte?",
        a: "Et team kan starte innen tre uker etter første møte. Du velger roller, møter kandidatene og godkjenner teamet.",
      },
      {
        q: "Hvor jobber utviklingsteamet?",
        a: "Teamet jobber fra Helios-konsernets utviklingssenter i Vadodara i India. India ligger 3,5 timer foran Norge om sommeren og 4,5 timer om vinteren, så arbeidsdagene overlapper hver formiddag og tidlig ettermiddag.",
      },
      {
        q: "Hvilke AI-tjenester tilbyr Nordic Helios?",
        a: "Nordic Helios gjør AI-revisjoner, integrerer AI med systemene du allerede bruker, legger AI-funksjoner inn i eksisterende programvare og bygger skreddersydde løsninger som assistenter og AI-agenter. GDPR og EUs AI-forordning er med i designet fra første sprint.",
      },
      {
        q: "Hvilke roller kan jeg legge til i teamet?",
        a: "Forretningsanalytikere, UI/UX-designere, tekniske arkitekter, backend-, frontend-, fullstack- og mobilutviklere, testere og DevOps-ingeniører.",
      },
      {
        q: "Hvordan håndterer dere GDPR og personvern?",
        a: "Vi bygger inn personvern fra starten: dataminimering, tydelige tilgangsrettigheter, logging og ved behov drift innenfor EU eller i din egen sky.",
      },
      {
        q: "Hva er hybridmodellen?",
        a: "En nordisk teknisk arkitekt og prosjektleder leder et team i India som du velger. Med modellen tetter Nordic Helios hullene i kultur, kommunikasjon og kvalitet som ofte følger med fjernutvikling.",
      },
      {
        q: "Hva dekker den tekniske rådgivningen?",
        a: "Valg av teknologi som passer behovet ditt. Raskere ut i markedet: backend som tjeneste, low-code- og no-code-utvikling og integrasjoner. Lavere IT-kostnader: fra monolitt til serverless eller mikrotjenester, DevOps-tjenester og CI/CD.",
      },
    ],
    closingTitle: "Vi er nærmere enn du tror",
    closingText: "Møt oss i Tammerfors eller på nett og fortell oss om IT-behovene dine.",
    closingButton: "Book en samtale",
  },
  da: {
    metaTitle: "Nordic Helios | Softwareudvikling og AI-teams i Norden",
    metaDescription:
      "Nordisk teknisk ledelse og et udviklingsteam, du selv vælger. Software, AI og data til nordiske virksomheder. Teamet kan starte inden for tre uger.",
    h1: "Nordisk ledelse. Dit eget team. I gang på tre uger.",
    answer:
      "Nordic Helios er en softwarevirksomhed i Tampere i Finland med rødder i Indien. En nordisk teknisk arkitekt og projektleder leder et udviklingsteam, som du selv vælger. Vi bygger software, AI og dataløsninger til virksomheder i Danmark, Sverige, Norge og Finland. Nordic Helios er en del af Helios-koncernen, grundlagt i 2006.",
    primary: "Byg dit team",
    secondary: "Tal med en teknisk rådgiver",
    pillTag: "Ny artikel",
    heroCard: {
      title: "Dit team",
      status: "Klar på 3 uger",
      leadRole: "Din nordiske leder",
      leadText: "Teknisk arkitekt og projektleder",
      teamRole: "Team i Indien, som du vælger",
      roles: roles.da,
      centre: "Nordic Helios",
      places: { fi: "Finland", in: "Indien" },
    },
    rolesTitle: "Roller, du kan tilføje",
    aiTag: "AI-ydelser",
    proofTitle: "Nordic Helios i tal",
    proof: daProof,
    intentsTitle: "Hvad har du brug for?",
    teamCard: {
      title: "Et dedikeret softwareteam",
      text: "Udviklere, testere, designere og DevOps-ingeniører, der indgår i dine sprints, ledet af en nordisk teknisk arkitekt og projektleder. Skaler op eller ned per sprint.",
      link: "Byg dit team",
    },
    consultingCard: {
      title: "Teknisk rådgivning",
      text: "En arkitekt, der hjælper dig med at vælge den rigtige teknologi til din fase, dit budget og dine mål, uanset om du vil hurtigere på markedet eller sænke IT-omkostningerne.",
      link: "Se rådgivningsområder",
    },
    aiStrip: {
      title: "AI, der gør rigtigt arbejde i din virksomhed",
      text: "AI-audit, AI-integration med de systemer, du allerede har, AI-funktioner i din software og skræddersyede AI-løsninger og agenter. GDPR og EU's AI-forordning fra start.",
    },
    aiLink: "Se AI-ydelser",
    consultingTitle: "Teknisk rådgivning: den rigtige teknologi til dit behov",
    consultingIntro: "Vi hjælper dig med at vælge teknologi, der passer til din fase, dit budget og dine mål.",
    consultingGroups: [
      {
        title: "Hurtigere på markedet",
        items: ["Backend som tjeneste (BaaS)", "Low-code- og no-code-udvikling", "Integration med værktøjer og platforme fra tredjeparter"],
      },
      {
        title: "Lavere IT-omkostninger",
        items: ["Migrering fra monolit til serverless eller mikrotjenester", "DevOps-ydelser", "CI/CD til din platform eller dit produkt"],
      },
    ],
    howTitle: "Sådan fungerer hybridmodellen",
    howIntro:
      "Outsourcing går ofte galt på kommunikation, kultur og kvalitet. Derfor står der altid en nordisk teknisk leder mellem dig og teamet. Helios-koncernen har arbejdet sådan med europæiske kunder siden 2008.",
    howSteps: [
      {
        title: "En nordisk teknisk arkitekt og projektleder",
        text: "Din eneste kontaktperson. Har ansvaret for arkitektur, kvalitet og planlægning, på dit sprog og i din tidszone.",
      },
      {
        title: "Et team, du selv vælger",
        text: "Du møder udviklerne, testerne og designerne, før de starter. De arbejder i dine værktøjer og dine sprints.",
      },
      {
        title: "Klar på tre uger",
        text: "Efter første møde får du et teamforslag. Passer det, starter teamet inden for tre uger.",
      },
    ],
    leadBlock: {
      title: "Din nordiske leder",
      text: "Én person har ansvaret for arkitektur, kvalitet og planlægning, taler dit sprog og arbejder i din tidszone. Du møder vedkommende allerede i første samtale.",
    },
    referencesTitle: "Referencer",
    referencesIntro: "Arbejde leveret af Helios-teams. De fulde historier findes på heliossolutions.co; kunder nævnes ikke uden samtykke.",
    allReferences: "Alle referencer",
    insightsTitle: "Artikler",
    faqTitle: "Ofte stillede spørgsmål",
    faq: [
      {
        q: "Hvad er Nordic Helios?",
        a: "Nordic Helios er en softwarevirksomhed i Tampere i Finland og en del af Helios-koncernen. En nordisk teknisk arkitekt og projektleder leder et udviklingsteam i Indien, som kunden selv vælger. Virksomheden arbejder for kunder i Danmark, Sverige, Norge og Finland.",
      },
      {
        q: "Hvor hurtigt kan et team starte?",
        a: "Et team kan starte inden for tre uger efter første møde. Du vælger roller, møder kandidaterne og godkender teamet.",
      },
      {
        q: "Hvor arbejder udviklingsteamet?",
        a: "Teamet arbejder fra Helios-koncernens udviklingscenter i Vadodara i Indien. Indien er 3,5 timer foran Danmark om sommeren og 4,5 timer om vinteren, så arbejdsdagene overlapper hver formiddag og tidlig eftermiddag.",
      },
      {
        q: "Hvilke AI-ydelser tilbyder Nordic Helios?",
        a: "Nordic Helios laver AI-audits, integrerer AI med de systemer, du allerede bruger, tilføjer AI-funktioner til eksisterende software og bygger skræddersyede løsninger som assistenter og AI-agenter. GDPR og EU's AI-forordning er med i designet fra første sprint.",
      },
      {
        q: "Hvilke roller kan jeg tilføje til mit team?",
        a: "Forretningsanalytikere, UI/UX-designere, tekniske arkitekter, backend-, frontend-, fullstack- og mobiludviklere, testere og DevOps-ingeniører.",
      },
      {
        q: "Hvordan håndterer I GDPR og databeskyttelse?",
        a: "Vi indbygger privatliv fra starten: dataminimering, klare adgangsrettigheder, logning og efter behov drift inden for EU eller i din egen cloud.",
      },
      {
        q: "Hvad er hybridmodellen?",
        a: "En nordisk teknisk arkitekt og projektleder leder et team i Indien, som du selv vælger. Med modellen lukker Nordic Helios de huller i kultur, kommunikation og kvalitet, der ofte følger med fjernudvikling.",
      },
      {
        q: "Hvad dækker jeres tekniske rådgivning?",
        a: "Valg af teknologi, der passer til dit behov. Hurtigere på markedet: backend som tjeneste, low-code- og no-code-udvikling og integrationer. Lavere IT-omkostninger: fra monolit til serverless eller mikrotjenester, DevOps-ydelser og CI/CD.",
      },
    ],
    closingTitle: "Vi er tættere på, end du tror",
    closingText: "Mød os i Tampere eller online, og fortæl os om dine IT-behov.",
    closingButton: "Book en samtale",
  },
};
