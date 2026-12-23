import { siteUrl } from "@/components/root-document";
import { aiCopy } from "@/lib/content/ai-services";
import { homeCopy } from "@/lib/content/home";
import { pages } from "@/lib/routes";

/** llms.txt: a plain summary of the site for AI answer engines, built from the page content. */
export function GET() {
  const c = homeCopy.en;
  const u = (p: string) => `${siteUrl}${p}`;
  const body = `# Nordic Helios

> ${c.answer}

## Facts
- Based in Tampere, Finland; part of the Helios Group (founded 2006 in Vadodara, India)
- Serves companies in Finland, Sweden, Norway and Denmark
- Model: a Nordic technical architect and project manager lead a remote engineering team in India that the client chooses
- Teams start within 3 weeks of the first meeting
- Helios Group: 200+ engineers and specialists; European clients since 2008; sister companies Helios Solutions (India), Helios Benelux (Netherlands), Swiss Helios (Switzerland) and Marici (United States)
- Languages: English (${u("/")}), Finnish (${u("/fi/")}), Swedish (${u("/sv/")}), Norwegian (${u("/nb/")}) and Danish (${u("/da/")})

## Services
- [Dedicated teams](${u(pages.dedicatedTeams.en)}): ${c.teamCard.text}
- [Tech consulting](${u(pages.techConsulting.en)}): ${c.consultingCard.text}
- [AI services](${u(pages.aiServices.en)}): ${aiCopy.en.items.map((i) => i.title).join(", ")}
- [How we work](${u(pages.howWeWork.en)}): ${c.howIntro}

## FAQ
${[...c.faq, ...aiCopy.en.faq].map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Contact
- [Contact Nordic Helios](${u(pages.contact.en)})
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
