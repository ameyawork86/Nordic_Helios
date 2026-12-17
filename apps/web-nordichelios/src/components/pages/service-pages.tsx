import type { Metadata } from "next";
import Image from "next/image";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/hero";
import { ProcessStepper } from "@/components/blocks/process-stepper";
import { ArrowLink, Button, Container, Section } from "@/components/ui";
import { ArrowRightIcon } from "@/components/ui/icons";
import { frameCopy } from "@/lib/copy";
import { homeCopy } from "@/lib/content/home";
import { teamBuilderStrings } from "@/lib/content/team-builder";
import type { Locale } from "@/lib/i18n";
import { anchors, pages } from "@/lib/routes";

/*
 * Service pages (owner request, 17 Dec 2026; Proposed). The Services menu
 * used to jump to home page sections; each service now has its own page in
 * English and Finnish: Dedicated teams, Tech consulting and How we work.
 * AI-assisted engineering and data stays unlinked until its P2 page.
 *
 * All body copy comes from the approved home copy (homeCopy), the
 * team-builder strings and the menu texts, so no new claims are made here.
 * The only new strings are the page furniture in `ui` (drafts, FI
 * [FI review]). Layout: breadcrumbs and hero with a photo, the service's
 * own sections, questions, the other services, then a CTA band.
 */

export type ServiceKey = "dedicatedTeams" | "techConsulting" | "howWeWork";

const ui: Record<
  Locale,
  {
    home: string;
    breadcrumb: string;
    services: string;
    otherServices: string;
    stepsTitle: string;
    readHow: string;
    afterLaunch: string;
  }
> = {
  en: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    services: "Services",
    otherServices: "Other services",
    stepsTitle: "From first call to a working team",
    readHow: "How the hybrid model works",
    afterLaunch: "After launch",
  },
  fi: {
    home: "Etusivu",
    breadcrumb: "Murupolku",
    services: "Palvelut",
    otherServices: "Muut palvelut",
    stepsTitle: "Ensimmäisestä puhelusta toimivaan tiimiin",
    readHow: "Näin hybridimalli toimii",
    afterLaunch: "Tulossa",
  },
};

const images: Record<ServiceKey, string> = {
  dedicatedTeams: "/images/teamlaptops.jpg",
  techConsulting: "/images/workshop.jpg",
  howWeWork: "/images/teampairing.jpg",
};

const order: ServiceKey[] = ["dedicatedTeams", "techConsulting", "howWeWork"];

const sectionSpace = "py-96 lg:py-[8rem]";
const sectionTitle = "text-section text-ink-brand";

/** Title and intro of each page, from the home copy. */
function head(key: ServiceKey, locale: Locale) {
  const c = homeCopy[locale];
  if (key === "dedicatedTeams") return { title: c.teamCard.title, intro: c.teamCard.text };
  if (key === "techConsulting") return { title: c.consultingTitle, intro: c.consultingCard.text };
  return { title: c.howTitle, intro: c.howIntro };
}

/** The menu entry for a service: label and one-line text. */
function menuEntry(key: ServiceKey, locale: Locale) {
  return frameCopy[locale].megaMenu.serviceLinks[order.indexOf(key)];
}

export function serviceMetadata(key: ServiceKey, locale: Locale): Metadata {
  const { intro } = head(key, locale);
  const label = menuEntry(key, locale).label;
  return {
    title: { absolute: `${label} | Nordic Helios (${locale === "fi" ? "prototyyppi" : "prototype"})` },
    description: intro,
    alternates: { languages: { en: pages[key].en, fi: pages[key].fi } },
  };
}

/* ------------------------------------------------------------------ */
/* Shared pieces                                                       */
/* ------------------------------------------------------------------ */

function ServiceShell({
  pageKey,
  locale,
  children,
  cta = true,
}: {
  pageKey: ServiceKey;
  locale: Locale;
  children: ReactNode;
  cta?: boolean;
}) {
  const t = ui[locale];
  const { title, intro } = head(pageKey, locale);
  const tb = teamBuilderStrings[locale];
  return (
    <>
      <PageHero
        title={title}
        intro={intro}
        before={
          <Breadcrumbs
            label={t.breadcrumb}
            items={[
              { label: t.home, href: pages.home[locale] },
              { label: t.services },
              { label: menuEntry(pageKey, locale).label },
            ]}
          />
        }
        aside={
          <div className="relative aspect-[4/3] overflow-hidden rounded-feature bg-surface-cool shadow-float">
            <Image
              src={images[pageKey]}
              alt=""
              fill
              priority
              sizes="(width >= 64rem) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />
      {children}
      <OtherServices current={pageKey} locale={locale} />
      {cta && (
        <CtaBand
          id={`${pageKey}-cta`}
          title={tb.title}
          text={tb.intro}
          action={{ label: homeCopy[locale].primary, href: anchors.buildTeam[locale] }}
        />
      )}
    </>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="mt-[0.2em] size-16 shrink-0"
      style={{ strokeWidth: "var(--icon-stroke)" }}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function Faq({ id, items, locale }: { id: string; items: { q: string; a: string }[]; locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <Section aria-labelledby={id} spacing="none" className={sectionSpace}>
      <Container className="grid gap-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-96">
        <h2
          id={id}
          className={`${sectionTitle} lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-48))] lg:self-start`}
        >
          {c.faqTitle}
        </h2>
        <div className="grid gap-12">
          {items.map((item) => (
            <details
              key={item.q}
              className="faq-item group rounded-panel border border-input/25 bg-surface transition-colors duration-(--motion-duration-base) open:border-input/40"
            >
              <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-16 rounded-panel px-24 py-24 font-display text-h3 text-ink-brand [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="grid size-[2.25rem] shrink-0 place-items-center rounded-full border border-input/40 transition-[background-color,border-color,color] duration-(--motion-duration-base) group-open:border-action-primary group-open:bg-action-primary group-open:text-action-primary-fg"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    className="size-16 transition-transform duration-(--motion-duration-slow) ease-(--motion-ease-expo) group-open:rotate-45"
                    style={{ strokeWidth: "var(--icon-stroke)" }}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-measure px-24 pb-24 text-body text-ink-secondary">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function LeadBlock({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <div
      data-reveal=""
      data-surface="light"
      className="grid overflow-hidden rounded-feature border border-input/15 bg-surface text-ink sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <div className="relative min-h-[12rem]">
        <Image
          src="/images/helsinki.jpg"
          alt=""
          fill
          sizes="(width >= 40rem) 24rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="grid content-center gap-12 p-32 lg:p-48">
        <h3 className="text-h3 text-ink-brand">{c.leadBlock.title}</h3>
        <p className="max-w-[56ch] text-body text-ink-secondary">{c.leadBlock.text}</p>
      </div>
    </div>
  );
}

/** Cards for the other two services and the P2 AI offer (not linked). */
function OtherServices({ current, locale }: { current: ServiceKey; locale: Locale }) {
  const t = ui[locale];
  const menu = frameCopy[locale].megaMenu;
  const others = order.filter((k) => k !== current);
  const id = `${current}-other-services`;
  return (
    <Section ground="birch" aria-labelledby={id} spacing="none" className={sectionSpace}>
      <Container>
        <h2 id={id} className={sectionTitle}>
          {t.otherServices}
        </h2>
        <ul className="mt-48 grid gap-24 md:grid-cols-3">
          {others.map((key) => {
            const entry = menuEntry(key, locale);
            return (
              <li key={key} data-reveal="">
                <NextLink
                  href={pages[key][locale]}
                  className="group grid h-full content-start overflow-hidden rounded-feature border border-input/15 bg-surface text-ink transition-shadow duration-(--motion-duration-base) hover:shadow-float"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-t-feature">
                    <Image
                      src={images[key]}
                      alt=""
                      fill
                      sizes="(width >= 48rem) 30vw, 100vw"
                      className="media-zoom object-cover"
                    />
                  </span>
                  <span className="grid gap-8 p-24">
                    <span className="flex items-center justify-between gap-16 text-h3 text-ink-brand">
                      {entry.label}
                      <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-expo) group-hover:translate-x-4" />
                    </span>
                    <span className="text-body text-ink-secondary">{entry.text}</span>
                  </span>
                </NextLink>
              </li>
            );
          })}
          <li data-reveal="">
            <div
              data-surface="dark"
              className="grid h-full content-start gap-12 rounded-feature bg-surface-deep p-24 text-ink-on-deep"
            >
              <p className="w-fit rounded-pill border border-ink-secondary-on-deep/50 px-12 py-4 text-ui font-medium text-ink-secondary-on-deep">
                {t.afterLaunch}
              </p>
              <p className="text-h3 text-ink-on-deep">{menu.aiItem.label}</p>
              <p className="text-body text-ink-secondary-on-deep">{menu.aiItem.text}</p>
            </div>
          </li>
        </ul>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Pages                                                               */
/* ------------------------------------------------------------------ */

export function DedicatedTeamsPage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const tb = teamBuilderStrings[locale];
  const t = ui[locale];
  return (
    <ServiceShell pageKey="dedicatedTeams" locale={locale}>
      <Section aria-labelledby="teams-roles-title" spacing="none" className="pb-96 lg:pb-[8rem]">
        <Container>
          <h2 id="teams-roles-title" className={sectionTitle}>
            {c.rolesTitle}
          </h2>
          <ul className="mt-48 grid gap-16 sm:grid-cols-2 lg:grid-cols-3">
            {tb.roleOptions.map((role, i) => (
              <li
                key={role.value}
                data-reveal=""
                className="flex items-center gap-16 rounded-panel border border-input/20 bg-surface p-24 transition-colors duration-(--motion-duration-base) hover:border-input/50"
              >
                <span
                  aria-hidden="true"
                  className="grid size-[2.5rem] shrink-0 place-items-center rounded-full bg-surface-cool text-ui text-ink-brand tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-h3 text-ink">{role.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-48">
            <Button href={anchors.buildTeam[locale]} arrow>
              {c.teamCard.link}
            </Button>
          </div>
        </Container>
      </Section>

      <Section ground="frost" aria-labelledby="teams-how-title" spacing="none" className={sectionSpace}>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-48 gap-y-16">
            <div className="max-w-[44rem]">
              <h2 id="teams-how-title" className={sectionTitle}>
                {c.howTitle}
              </h2>
              <p className="mt-16 text-lead text-ink-secondary">{c.howIntro}</p>
            </div>
            <ArrowLink href={pages.howWeWork[locale]}>{t.readHow}</ArrowLink>
          </div>
          <ol className="mt-48 grid gap-24 md:grid-cols-3">
            {c.howSteps.map((step, i) => (
              <li
                key={step.title}
                data-reveal=""
                className="grid content-start gap-12 rounded-feature bg-surface p-32"
              >
                <span className="text-ui text-ink-meta tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h3 text-ink-brand">{step.title}</h3>
                <p className="text-body text-ink-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-48">
            <LeadBlock locale={locale} />
          </div>
        </Container>
      </Section>

      <Faq id="teams-faq-title" items={c.faq.slice(0, 3)} locale={locale} />
    </ServiceShell>
  );
}

export function TechConsultingPage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  return (
    <ServiceShell pageKey="techConsulting" locale={locale} cta={false}>
      <Section aria-label={c.consultingCard.title} spacing="none" className="pb-96 lg:pb-[8rem]">
        <Container>
          <div className="grid gap-24 lg:grid-cols-2">
            {c.consultingGroups.map((g, i) => (
              <section
                key={g.title}
                data-reveal=""
                aria-labelledby={`consulting-group-${i}`}
                data-surface={i === 1 ? "dark" : "light"}
                className={
                  i === 1
                    ? "grid content-start gap-24 rounded-feature bg-surface-deep p-32 text-ink-on-deep lg:p-48"
                    : "grid content-start gap-24 rounded-feature bg-surface-cool p-32 text-ink lg:p-48"
                }
              >
                <span
                  aria-hidden="true"
                  className={`text-ui tabular-nums ${i === 1 ? "text-ink-secondary-on-deep" : "text-ink-meta"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2
                  id={`consulting-group-${i}`}
                  className={`text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em] ${i === 1 ? "text-ink-on-deep" : "text-ink-brand"}`}
                >
                  {g.title}
                </h2>
                <ul className="grid gap-12">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className={`flex gap-12 text-body ${i === 1 ? "text-ink-secondary-on-deep" : "text-ink-secondary"}`}
                    >
                      <span className={i === 1 ? "text-[var(--color-ref-nordic-aurora)]" : "text-ink-brand"}>
                        <CheckIcon />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="mt-48 flex flex-wrap gap-12">
            <Button href={pages.contact[locale]} arrow>
              {c.secondary}
            </Button>
          </div>
        </Container>
      </Section>

      <Faq id="consulting-faq-title" items={c.faq.slice(3, 4)} locale={locale} />
    </ServiceShell>
  );
}

export function HowWeWorkPage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const t = ui[locale];
  return (
    <ServiceShell pageKey="howWeWork" locale={locale}>
      <Section ground="frost" aria-labelledby="how-steps-title" spacing="none" className={sectionSpace}>
        <Container>
          <ProcessStepper
            railLabel={locale === "fi" ? "Vaiheet" : "Steps"}
            stepLabel={locale === "fi" ? "Vaihe" : "Step"}
            steps={c.howSteps}
            heading={
              <h2 id="how-steps-title" className={sectionTitle}>
                {t.stepsTitle}
              </h2>
            }
          />
          <div className="mt-64">
            <LeadBlock locale={locale} />
          </div>
        </Container>
      </Section>

      <Faq id="how-faq-title" items={c.faq.slice(0, 2)} locale={locale} />
    </ServiceShell>
  );
}
