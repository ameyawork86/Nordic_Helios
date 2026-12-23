import type { Locale } from "@/lib/i18n";

/*
 * AI services page (added December 2026, replaces the "after launch" AI
 * placeholder). AI audit, AI integration, AI in existing software, custom AI
 * and AI agents. Same claims in every language; the Nordic languages need a
 * native review before launch.
 */

export type AiCopy = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  intro: string;
  answerTitle: string;
  answer: string;
  servicesTitle: string;
  items: { title: string; text: string }[];
  stepsTitle: string;
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  cta: string;
};

export const aiCopy: Record<Locale, AiCopy> = {
  en: {
    metaTitle: "AI consulting, AI integration and AI audits | Nordic Helios",
    metaDescription:
      "AI consultants for Nordic companies: AI audits, AI integration with your systems, AI in your existing software and custom AI solutions. From Tampere, Finland.",
    title: "AI services for Nordic companies",
    intro:
      "Our AI consultants first find where AI pays off. Then we connect AI to the systems you already run, or build a custom solution, with GDPR and the EU AI Act built in from the start.",
    answerTitle: "What AI services does Nordic Helios offer?",
    answer:
      "Nordic Helios, a software house in Tampere, Finland, and part of the Helios Group, offers AI audits and readiness assessments, AI consulting, AI integration with existing systems, AI features for software you already run, and custom AI solutions such as assistants and AI agents. A Nordic lead runs every project, and a team can start within three weeks.",
    servicesTitle: "What we do",
    items: [
      { title: "AI audit and readiness assessment", text: "A review of your processes, data quality, security and the AI tools you already use. You get a ranked list of use cases, the risks for each and a costed plan." },
      { title: "AI consulting and roadmap", text: "Which use case to fund first, buy or build for each one, the data and skills you need, and how to measure the result." },
      { title: "AI integration", text: "Connect language models and AI services to your CRM, ERP, help desk and document stores through secure APIs, with your existing access rights." },
      { title: "AI in your existing software", text: "Smart search, summaries, data extraction from documents and an assistant inside the application you already run. No rebuild needed." },
      { title: "Custom AI solutions", text: "Assistants that answer from your own documents (RAG), machine learning and computer vision, built for one business question." },
      { title: "AI agents and automation", text: "Agents that complete multi-step tasks through tools you approve. A person approves high-impact actions, and every step is logged." },
    ],
    stepsTitle: "How an AI project runs",
    steps: [
      { title: "AI audit", text: "Map processes, data and tools, and rank the use cases." },
      { title: "One use case", text: "Pick one with a clear owner and a result you can measure." },
      { title: "Proof of concept", text: "Build on your own data and measure quality with a test set." },
      { title: "Integration and launch", text: "Connect to your systems with security, logging and access rules. Then improve." },
    ],
    faq: [
      {
        q: "What is an AI audit?",
        a: "An AI audit shows where AI can save time or money in your business and what stands in the way. Nordic Helios reviews your processes, data quality, security, current AI tools and costs, and delivers a written report with ranked use cases, risks under GDPR and the EU AI Act, and a costed plan.",
      },
      {
        q: "Can you add AI to software we already have?",
        a: "Yes. Nordic Helios adds AI features to existing web, mobile and business applications through APIs, without a rebuild. Common features are smart search, document summaries, data extraction from forms and an assistant that answers from your own content.",
      },
      {
        q: "How do you keep our data safe when we use AI?",
        a: "We choose the model setup per use case: commercial APIs on terms that exclude training on your data, AI services in your own cloud account inside the EU, or self-hosted open models. Access follows your existing permissions, and answers are logged with their sources.",
      },
      {
        q: "Do we need custom AI, or is a ready-made tool enough?",
        a: "It depends on the task. Ready-made tools such as Microsoft Copilot cover general office work well. Integrated or custom AI makes sense when the task depends on your own data, systems or rules. The AI audit tells you which fits each use case, including when buying is the better choice.",
      },
    ],
    cta: "Talk to an AI consultant",
  },
  fi: {
    metaTitle: "Tekoälykonsultointi, -integrointi ja -auditointi | Nordic Helios",
    metaDescription:
      "Tekoälykonsultit pohjoismaisille yrityksille: tekoälyauditointi, tekoälyn integrointi, tekoäly nykyiseen ohjelmistoon ja räätälöidyt ratkaisut. Tampereelta.",
    title: "Tekoälypalvelut pohjoismaisille yrityksille",
    intro:
      "Tekoälykonsulttimme selvittävät ensin, missä tekoäly kannattaa. Sen jälkeen liitämme tekoälyn nykyisiin järjestelmiisi tai rakennamme räätälöidyn ratkaisun. GDPR ja EU:n tekoälysäädös ovat mukana alusta asti.",
    answerTitle: "Mitä tekoälypalveluita Nordic Helios tarjoaa?",
    answer:
      "Nordic Helios on tamperelainen ohjelmistotalo ja osa Helios-konsernia. Se tarjoaa tekoälyauditointeja ja valmiusarvioita, tekoälykonsultointia, tekoälyn integrointia nykyisiin järjestelmiin, tekoälytoimintoja olemassa oleviin ohjelmistoihin sekä räätälöityjä ratkaisuja, kuten avustajia ja tekoälyagentteja. Jokaista projektia johtaa pohjoismainen vetäjä, ja tiimi voi aloittaa kolmessa viikossa.",
    servicesTitle: "Mitä teemme",
    items: [
      { title: "Tekoälyauditointi ja valmiusarvio", text: "Käymme läpi prosessit, datan laadun, tietoturvan ja käyttämäsi tekoälytyökalut. Saat priorisoidun listan käyttökohteista, niiden riskit ja kustannusarvion." },
      { title: "Tekoälykonsultointi ja tiekartta", text: "Mihin käyttökohteeseen panostetaan ensin, ostetaanko vai rakennetaanko, mitä dataa ja osaamista tarvitaan ja miten tulosta mitataan." },
      { title: "Tekoälyn integrointi", text: "Liitämme kielimallit ja tekoälypalvelut CRM-, ERP- ja asiakaspalvelujärjestelmiin sekä dokumentteihin turvallisten rajapintojen kautta, nykyisin käyttöoikeuksin." },
      { title: "Tekoälyä nykyiseen ohjelmistoon", text: "Älykäs haku, tiivistelmät, tietojen poiminta dokumenteista ja avustaja sovellukseen, joka sinulla jo on. Ilman uudelleenrakentamista." },
      { title: "Räätälöidyt tekoälyratkaisut", text: "Avustajat, jotka vastaavat omien dokumenttiesi pohjalta (RAG), koneoppiminen ja konenäkö yhteen liiketoiminnan kysymykseen." },
      { title: "Tekoälyagentit ja automaatio", text: "Agentit, jotka hoitavat monivaiheisia tehtäviä hyväksymilläsi työkaluilla. Ihminen hyväksyy merkittävät toimet, ja jokainen vaihe lokitetaan." },
    ],
    stepsTitle: "Näin tekoälyprojekti etenee",
    steps: [
      { title: "Tekoälyauditointi", text: "Kartoitamme prosessit, datan ja työkalut ja priorisoimme käyttökohteet." },
      { title: "Yksi käyttökohde", text: "Valitaan yksi, jolla on selkeä omistaja ja mitattava tulos." },
      { title: "Konseptin todennus", text: "Rakennamme omalla datallasi ja mittaamme laadun testiaineistolla." },
      { title: "Integrointi ja käyttöönotto", text: "Liitämme järjestelmiisi tietoturvan, lokituksen ja käyttöoikeuksien kanssa. Sitten kehitämme." },
    ],
    faq: [
      {
        q: "Mikä on tekoälyauditointi?",
        a: "Tekoälyauditointi näyttää, missä tekoäly voi säästää aikaa tai rahaa ja mikä on esteenä. Nordic Helios käy läpi prosessit, datan laadun, tietoturvan, nykyiset tekoälytyökalut ja kustannukset. Saat raportin priorisoiduista käyttökohteista, riskeistä GDPR:n ja EU:n tekoälysäädöksen kannalta sekä kustannusarviosta.",
      },
      {
        q: "Voitteko lisätä tekoälyä nykyiseen ohjelmistoomme?",
        a: "Kyllä. Nordic Helios lisää tekoälytoimintoja olemassa oleviin verkko-, mobiili- ja yrityssovelluksiin rajapintojen kautta ilman uudelleenrakentamista. Tyypillisiä ovat älykäs haku, tiivistelmät, tietojen poiminta lomakkeista ja avustaja, joka vastaa omasta sisällöstäsi.",
      },
      {
        q: "Miten pidätte datamme turvassa?",
        a: "Valitsemme mallin käyttökohteen mukaan: kaupalliset rajapinnat ehdoin, jotka estävät datasi käytön koulutukseen, tekoälypalvelut omassa pilvitilissäsi EU:ssa tai omat avoimet mallit. Pääsy noudattaa nykyisiä käyttöoikeuksiasi, ja vastaukset lokitetaan lähteineen.",
      },
      {
        q: "Tarvitsemmeko räätälöityä tekoälyä vai riittääkö valmis työkalu?",
        a: "Se riippuu tehtävästä. Valmiit työkalut, kuten Microsoft Copilot, sopivat hyvin yleiseen toimistotyöhön. Integroitu tai räätälöity tekoäly kannattaa, kun tehtävä riippuu omasta datastasi, järjestelmistäsi tai säännöistäsi. Auditointi kertoo, mikä sopii kuhunkin käyttökohteeseen.",
      },
    ],
    cta: "Puhu tekoälykonsultin kanssa",
  },
  sv: {
    metaTitle: "AI-konsulter, AI-integration och AI-revision | Nordic Helios",
    metaDescription:
      "AI-konsulter för nordiska företag: AI-revision, AI-integration med dina system, AI i befintlig mjukvara och skräddarsydda AI-lösningar. Från Tammerfors.",
    title: "AI-tjänster för nordiska företag",
    intro:
      "Våra AI-konsulter tar först reda på var AI lönar sig. Sedan kopplar vi AI till systemen du redan har, eller bygger en egen lösning, med GDPR och EU:s AI-förordning från början.",
    answerTitle: "Vilka AI-tjänster erbjuder Nordic Helios?",
    answer:
      "Nordic Helios är ett mjukvaruföretag i Tammerfors, Finland, och en del av Helios-koncernen. Företaget erbjuder AI-revisioner och mognadsanalyser, AI-rådgivning, AI-integration med befintliga system, AI-funktioner i mjukvara du redan har och skräddarsydda lösningar som assistenter och AI-agenter. En nordisk ledare driver varje projekt, och ett team kan starta inom tre veckor.",
    servicesTitle: "Det här gör vi",
    items: [
      { title: "AI-revision och mognadsanalys", text: "Vi går igenom processer, datakvalitet, säkerhet och AI-verktygen du redan använder. Du får en rangordnad lista med användningsfall, riskerna för varje och en kostnadsberäknad plan." },
      { title: "AI-rådgivning och färdplan", text: "Vilket användningsfall som ska prioriteras, köpa eller bygga, vilken data och kompetens som behövs och hur resultatet mäts." },
      { title: "AI-integration", text: "Vi kopplar språkmodeller och AI-tjänster till CRM, affärssystem, kundtjänst och dokument via säkra API:er, med dina befintliga behörigheter." },
      { title: "AI i befintlig mjukvara", text: "Smart sökning, sammanfattningar, datautläsning ur dokument och en assistent i applikationen du redan har. Utan att bygga om." },
      { title: "Skräddarsydda AI-lösningar", text: "Assistenter som svarar utifrån dina egna dokument (RAG), maskininlärning och bildigenkänning, byggda för en affärsfråga." },
      { title: "AI-agenter och automation", text: "Agenter som utför uppgifter i flera steg med verktyg du godkänner. En människa godkänner viktiga åtgärder, och varje steg loggas." },
    ],
    stepsTitle: "Så går ett AI-projekt till",
    steps: [
      { title: "AI-revision", text: "Kartlägg processer, data och verktyg och rangordna användningsfallen." },
      { title: "Ett användningsfall", text: "Välj ett med en tydlig ägare och ett mätbart resultat." },
      { title: "Konceptbevis", text: "Bygg på din egen data och mät kvaliteten med en testuppsättning." },
      { title: "Integration och lansering", text: "Koppla till dina system med säkerhet, loggning och behörigheter. Förbättra sedan." },
    ],
    faq: [
      {
        q: "Vad är en AI-revision?",
        a: "En AI-revision visar var AI kan spara tid eller pengar i ditt företag och vad som står i vägen. Nordic Helios går igenom processer, datakvalitet, säkerhet, nuvarande AI-verktyg och kostnader och levererar en rapport med rangordnade användningsfall, risker enligt GDPR och EU:s AI-förordning samt en kostnadsberäknad plan.",
      },
      {
        q: "Kan ni lägga till AI i mjukvara vi redan har?",
        a: "Ja. Nordic Helios lägger till AI-funktioner i befintliga webb-, mobil- och affärsapplikationer via API:er, utan att bygga om. Vanliga funktioner är smart sökning, sammanfattningar, datautläsning ur formulär och en assistent som svarar utifrån ditt eget innehåll.",
      },
      {
        q: "Hur skyddar ni våra data när vi använder AI?",
        a: "Vi väljer modellupplägg per användningsfall: kommersiella API:er med villkor som utesluter träning på dina data, AI-tjänster i ditt eget molnkonto inom EU eller egenhostade öppna modeller. Åtkomsten följer dina befintliga behörigheter, och svaren loggas med sina källor.",
      },
      {
        q: "Behöver vi skräddarsydd AI, eller räcker ett färdigt verktyg?",
        a: "Det beror på uppgiften. Färdiga verktyg som Microsoft Copilot fungerar bra för allmänt kontorsarbete. Integrerad eller skräddarsydd AI lönar sig när uppgiften bygger på dina egna data, system eller regler. AI-revisionen visar vad som passar för varje användningsfall.",
      },
    ],
    cta: "Prata med en AI-konsult",
  },
  nb: {
    metaTitle: "AI-rådgivning, AI-integrasjon og AI-revisjon | Nordic Helios",
    metaDescription:
      "AI-konsulenter for nordiske bedrifter: AI-revisjon, AI-integrasjon med systemene dine, AI i programvaren du har og skreddersydde AI-løsninger. Fra Tammerfors.",
    title: "AI-tjenester for nordiske bedrifter",
    intro:
      "AI-konsulentene våre finner først ut hvor AI lønner seg. Deretter kobler vi AI til systemene du allerede har, eller bygger en egen løsning, med GDPR og EUs AI-forordning fra starten.",
    answerTitle: "Hvilke AI-tjenester tilbyr Nordic Helios?",
    answer:
      "Nordic Helios er et programvareselskap i Tammerfors i Finland og en del av Helios-konsernet. Selskapet tilbyr AI-revisjoner og modenhetsvurderinger, AI-rådgivning, AI-integrasjon med eksisterende systemer, AI-funksjoner i programvare du allerede har og skreddersydde løsninger som assistenter og AI-agenter. En nordisk leder driver hvert prosjekt, og et team kan starte innen tre uker.",
    servicesTitle: "Dette gjør vi",
    items: [
      { title: "AI-revisjon og modenhetsvurdering", text: "Vi går gjennom prosesser, datakvalitet, sikkerhet og AI-verktøyene du allerede bruker. Du får en prioritert liste med bruksområder, risikoen for hvert og en kostnadsberegnet plan." },
      { title: "AI-rådgivning og veikart", text: "Hvilket bruksområde som bør prioriteres, kjøpe eller bygge, hvilke data og hvilken kompetanse som trengs og hvordan resultatet måles." },
      { title: "AI-integrasjon", text: "Vi kobler språkmodeller og AI-tjenester til CRM, ERP, kundeservice og dokumenter via sikre API-er, med tilgangsrettighetene du allerede har." },
      { title: "AI i programvaren du har", text: "Smart søk, sammendrag, uthenting av data fra dokumenter og en assistent i applikasjonen du allerede bruker. Uten å bygge på nytt." },
      { title: "Skreddersydde AI-løsninger", text: "Assistenter som svarer ut fra dine egne dokumenter (RAG), maskinlæring og bildegjenkjenning, bygget for ett forretningsspørsmål." },
      { title: "AI-agenter og automatisering", text: "Agenter som utfører oppgaver i flere steg med verktøy du godkjenner. Et menneske godkjenner viktige handlinger, og hvert steg logges." },
    ],
    stepsTitle: "Slik går et AI-prosjekt",
    steps: [
      { title: "AI-revisjon", text: "Kartlegg prosesser, data og verktøy og prioriter bruksområdene." },
      { title: "Ett bruksområde", text: "Velg ett med en tydelig eier og et målbart resultat." },
      { title: "Konseptbevis", text: "Bygg på dine egne data og mål kvaliteten med et testsett." },
      { title: "Integrasjon og lansering", text: "Koble til systemene dine med sikkerhet, logging og tilganger. Forbedre deretter." },
    ],
    faq: [
      {
        q: "Hva er en AI-revisjon?",
        a: "En AI-revisjon viser hvor AI kan spare tid eller penger i bedriften din, og hva som står i veien. Nordic Helios går gjennom prosesser, datakvalitet, sikkerhet, dagens AI-verktøy og kostnader, og leverer en rapport med prioriterte bruksområder, risikoer etter GDPR og EUs AI-forordning og en kostnadsberegnet plan.",
      },
      {
        q: "Kan dere legge AI inn i programvare vi allerede har?",
        a: "Ja. Nordic Helios legger AI-funksjoner inn i eksisterende nett-, mobil- og forretningsapplikasjoner via API-er, uten å bygge på nytt. Vanlige funksjoner er smart søk, sammendrag, uthenting av data fra skjemaer og en assistent som svarer ut fra ditt eget innhold.",
      },
      {
        q: "Hvordan beskytter dere dataene våre når vi bruker AI?",
        a: "Vi velger modelloppsett per bruksområde: kommersielle API-er med vilkår som utelukker trening på dataene dine, AI-tjenester i din egen skykonto innenfor EU eller selvhostede åpne modeller. Tilgangen følger rettighetene du allerede har, og svarene logges med kildene sine.",
      },
      {
        q: "Trenger vi skreddersydd AI, eller holder et ferdig verktøy?",
        a: "Det kommer an på oppgaven. Ferdige verktøy som Microsoft Copilot dekker vanlig kontorarbeid godt. Integrert eller skreddersydd AI lønner seg når oppgaven avhenger av dine egne data, systemer eller regler. AI-revisjonen viser hva som passer for hvert bruksområde.",
      },
    ],
    cta: "Snakk med en AI-konsulent",
  },
  da: {
    metaTitle: "AI-rådgivning, AI-integration og AI-audit | Nordic Helios",
    metaDescription:
      "AI-konsulenter til nordiske virksomheder: AI-audit, AI-integration med dine systemer, AI i din eksisterende software og skræddersyede AI-løsninger. Fra Tampere.",
    title: "AI-ydelser til nordiske virksomheder",
    intro:
      "Vores AI-konsulenter finder først ud af, hvor AI kan betale sig. Derefter kobler vi AI på de systemer, du allerede har, eller bygger en løsning til dig, med GDPR og EU's AI-forordning fra starten.",
    answerTitle: "Hvilke AI-ydelser tilbyder Nordic Helios?",
    answer:
      "Nordic Helios er en softwarevirksomhed i Tampere i Finland og en del af Helios-koncernen. Virksomheden tilbyder AI-audits og modenhedsvurderinger, AI-rådgivning, AI-integration med eksisterende systemer, AI-funktioner i software, du allerede har, og skræddersyede løsninger som assistenter og AI-agenter. En nordisk leder står for hvert projekt, og et team kan starte inden for tre uger.",
    servicesTitle: "Det gør vi",
    items: [
      { title: "AI-audit og modenhedsvurdering", text: "Vi gennemgår processer, datakvalitet, sikkerhed og de AI-værktøjer, du allerede bruger. Du får en prioriteret liste over anvendelser, risiciene ved hver og en plan med omkostninger." },
      { title: "AI-rådgivning og køreplan", text: "Hvilken anvendelse der skal prioriteres, købe eller bygge, hvilke data og kompetencer der skal til, og hvordan resultatet måles." },
      { title: "AI-integration", text: "Vi kobler sprogmodeller og AI-tjenester på CRM, ERP, kundeservice og dokumenter via sikre API'er, med de adgangsrettigheder, du allerede har." },
      { title: "AI i din eksisterende software", text: "Smart søgning, resuméer, udtræk af data fra dokumenter og en assistent i den applikation, du allerede bruger. Uden at bygge om." },
      { title: "Skræddersyede AI-løsninger", text: "Assistenter, der svarer ud fra dine egne dokumenter (RAG), maskinlæring og billedgenkendelse, bygget til ét forretningsspørgsmål." },
      { title: "AI-agenter og automatisering", text: "Agenter, der udfører opgaver i flere trin med værktøjer, du godkender. Et menneske godkender vigtige handlinger, og hvert trin logges." },
    ],
    stepsTitle: "Sådan forløber et AI-projekt",
    steps: [
      { title: "AI-audit", text: "Kortlæg processer, data og værktøjer, og prioriter anvendelserne." },
      { title: "Én anvendelse", text: "Vælg én med en klar ejer og et målbart resultat." },
      { title: "Proof of concept", text: "Byg på dine egne data, og mål kvaliteten med et testsæt." },
      { title: "Integration og lancering", text: "Kobl på dine systemer med sikkerhed, logning og adgangsrettigheder. Forbedr derefter." },
    ],
    faq: [
      {
        q: "Hvad er en AI-audit?",
        a: "En AI-audit viser, hvor AI kan spare tid eller penge i din virksomhed, og hvad der står i vejen. Nordic Helios gennemgår processer, datakvalitet, sikkerhed, nuværende AI-værktøjer og omkostninger og leverer en rapport med prioriterede anvendelser, risici efter GDPR og EU's AI-forordning og en plan med omkostninger.",
      },
      {
        q: "Kan I tilføje AI til software, vi allerede har?",
        a: "Ja. Nordic Helios tilføjer AI-funktioner til eksisterende web-, mobil- og forretningsapplikationer via API'er, uden at bygge om. Typiske funktioner er smart søgning, resuméer, udtræk af data fra formularer og en assistent, der svarer ud fra dit eget indhold.",
      },
      {
        q: "Hvordan beskytter I vores data, når vi bruger AI?",
        a: "Vi vælger modelopsætning efter anvendelse: kommercielle API'er med vilkår, der udelukker træning på dine data, AI-tjenester i din egen cloudkonto inden for EU eller selvhostede åbne modeller. Adgangen følger dine eksisterende rettigheder, og svarene logges med deres kilder.",
      },
      {
        q: "Har vi brug for skræddersyet AI, eller er et færdigt værktøj nok?",
        a: "Det afhænger af opgaven. Færdige værktøjer som Microsoft Copilot dækker almindeligt kontorarbejde godt. Integreret eller skræddersyet AI giver mening, når opgaven afhænger af dine egne data, systemer eller regler. AI-auditten viser, hvad der passer til hver anvendelse.",
      },
    ],
    cta: "Tal med en AI-konsulent",
  },
};
