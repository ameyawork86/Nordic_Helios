import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { ArticleCard } from "@/components/blocks/article-card";
import { Hero } from "@/components/blocks/hero";
import { ProcessStepper } from "@/components/blocks/process-stepper";
import { ProofStrip } from "@/components/blocks/proof-strip";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { StackScroller } from "@/components/blocks/services-stack";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Button, Container, Section } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { homeCopy } from "@/lib/content/home";
import { postById, postHref, posts } from "@/lib/content/insights";
import { homeStoryIds, stories } from "@/lib/content/references";
import { teamBuilderStrings } from "@/lib/content/team-builder";
import { FaqSchema } from "@/components/blocks/faq-schema";
import { prototypeLabel, type Locale, uiLabels } from "@/lib/i18n";
import { anchorId, anchors, pages, languageAlternates } from "@/lib/routes";

/*
 * Home page (PRD 7.6 order; copy file section 2), EN and FI.
 *
 * Redesign 17 Dec 2026 (Proposed):
 *   Hero on a soft aurora field, proof strip on Navy
 *   > What do you need? as three stacked, sticky service cards (teams,
 *     consulting, AI and data after launch; 21st.dev "services-stack")
 *   > How the hybrid model works as a scroll-linked stepper with line art
 *     (21st.dev "process-stepper-line-art") and the Nordic lead card
 *   > References: one wide feature card and two cards (thoughtbot)
 *   > Insights: three cards with covers (Simform)
 *   > Team-builder band (Spruce, the page's one Spruce band, 6.4.1)
 *   > FAQ.
 * The closing "Let's meet" CTA moved into the site footer, where it runs
 * as a text marquee on every page.
 * Industries (7.6 item 5) is left out: no industry list exists [Verify
 * list with sales].
 */

export function homeMetadata(locale: Locale): Metadata {
  const c = homeCopy[locale];
  return {
    title: { absolute: `${c.metaTitle} (${prototypeLabel[locale]})` },
    description: c.metaDescription,
    alternates: { canonical: pages.home[locale], languages: languageAlternates("home") },
  };
}

const sectionSpace = "py-96 lg:py-[8rem]";
const sectionTitle = "text-section text-ink-brand";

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

/** One sticky service card. `tone` sets its ground. */
function StackCard({
  id,
  index,
  tone,
  image,
  compact = false,
  children,
}: {
  id?: string;
  /** No minimum height: for a card with little text. */
  compact?: boolean;
  index: number;
  tone: "white" | "frost" | "navy";
  image: string;
  children: ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <li
      id={id}
      className="stack-card scroll-mt-[calc(var(--site-header-height)+var(--space-32))]"
      style={{ "--stack-i": index } as CSSProperties}
    >
      <div
        data-surface={dark ? "dark" : "light"}
        className={cx(
          "stack-card-inner grid overflow-hidden rounded-feature border lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]",
          !compact && "lg:min-h-[34rem]",
          tone === "white" && "border-input/20 bg-surface text-ink",
          tone === "frost" && "border-input/15 bg-surface-cool text-ink",
          dark && "border-transparent bg-surface-deep text-ink-on-deep",
        )}
      >
        <div className="relative min-h-[14rem] sm:min-h-[18rem] lg:order-last">
          <Image
            src={image}
            alt=""
            fill
            sizes="(width >= 64rem) 32rem, 100vw"
            className="object-cover"
          />
        </div>
        <div className={cx("flex flex-col gap-16 p-32 lg:p-48", compact && "lg:justify-center")}>
          {children}
        </div>
      </div>
    </li>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const tb = teamBuilderStrings[locale];
  const homeStories = homeStoryIds.map((id) => stories.find((s) => s.id === id)!);
  const [featureStory, ...otherStories] = homeStories;
  const ids = {
    teams: anchorId("teams", locale),
    consulting: anchorId("consulting", locale),
    how: anchorId("howWeWork", locale),
    build: anchorId("buildTeam", locale),
  };
  const related = (story: (typeof stories)[number]) => {
    const post = story.relatedPost ? postById(story.relatedPost) : undefined;
    return post ? { href: postHref(post, locale), title: post.title[locale] } : undefined;
  };

  return (
    <>
      <Hero
        title={c.h1}
        lead={<span lang={c.answerLang}>{c.answer}</span>}
        primary={{ label: c.primary, href: anchors.buildTeam[locale] }}
        secondary={{ label: c.secondary, href: pages.contact[locale] }}
        card={c.heroCard}
      >
        <ProofStrip title={c.proofTitle} items={c.proof} />
      </Hero>

      {/* What do you need? Two intents (delivery plan, Website 1) and the P2 AI offer. */}
      <Section aria-labelledby="home-intents-title" spacing="none" className={sectionSpace}>
        <Container>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-64">
            <h2 id="home-intents-title" className={sectionTitle}>
              {c.intentsTitle}
            </h2>
            <p className="max-w-[52ch] text-lead text-ink-secondary">{c.metaDescription}</p>
          </div>

          <StackScroller className="mt-48 grid gap-24 lg:mt-64 lg:gap-48">
            <StackCard id={ids.teams} index={0} tone="white" image="/images/teamlaptops.jpg">
              <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-ink-brand">
                {c.teamCard.title}
              </h3>
              <p className="max-w-[52ch] text-body text-ink-secondary">{c.teamCard.text}</p>
              <div className="mt-8">
                <p className="text-ui text-ink">{c.rolesTitle}</p>
                <ul className="mt-12 flex flex-wrap gap-8">
                  {tb.roleOptions.map((role) => (
                    <li
                      key={role.value}
                      className="rounded-pill border border-input/35 px-12 py-4 text-ui font-medium text-ink"
                    >
                      {role.label}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto pt-16">
                <Button href={anchors.buildTeam[locale]} arrow>
                  {c.teamCard.link}
                </Button>
              </div>
            </StackCard>

            <StackCard id={ids.consulting} index={1} tone="frost" image="/images/workshop.jpg">
              <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-ink-brand">
                {c.consultingTitle}
              </h3>
              <p className="max-w-[52ch] text-body text-ink-secondary">{c.consultingCard.text}</p>
              <div className="grid gap-24 sm:grid-cols-2">
                {c.consultingGroups.map((g) => (
                  <div key={g.title}>
                    <h4 className="text-ui text-ink">{g.title}</h4>
                    <ul className="mt-12 grid gap-8">
                      {g.items.map((item) => (
                        <li key={item} className="flex gap-8 text-body text-ink-secondary">
                          <span className="text-ink-brand">
                            <CheckIcon />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-16">
                <Button href={pages.contact[locale]} variant="secondary" arrow>
                  {c.secondary}
                </Button>
              </div>
            </StackCard>

            <StackCard index={2} tone="navy" image="/images/dashlaptop.jpg" compact>
              <p className="w-fit rounded-pill border border-ink-secondary-on-deep/50 px-12 py-4 text-ui font-medium text-ink-secondary-on-deep">
                {c.aiTag}
              </p>
              <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-ink-on-deep">
                {c.aiStrip.title}
              </h3>
              <p className="max-w-[52ch] text-body text-ink-secondary-on-deep">{c.aiStrip.text}</p>
              <div className="mt-auto pt-16">
                <Button href={pages.aiServices[locale]} variant="secondary" arrow>
                  {c.aiLink}
                </Button>
              </div>
            </StackCard>
          </StackScroller>
        </Container>
      </Section>

      {/* How the hybrid model works */}
      <Section
        ground="frost"
        id={ids.how}
        aria-labelledby={`${ids.how}-title`}
        spacing="none"
        className={sectionSpace}
      >
        <Container>
          <ProcessStepper
            railLabel={uiLabels[locale].steps}
            stepLabel={uiLabels[locale].step}
            steps={c.howSteps}
            heading={
              <>
                <h2 id={`${ids.how}-title`} className={sectionTitle}>
                  {c.howTitle}
                </h2>
                <p className="mt-24 max-w-[48ch] text-lead text-ink-secondary">{c.howIntro}</p>
              </>
            }
          />

          <div
            data-reveal=""
            data-surface="light"
            className="mt-64 grid overflow-hidden rounded-feature bg-surface text-ink sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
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
        </Container>
      </Section>

      {/* References (thoughtbot) */}
      <Section aria-labelledby="home-references-title" spacing="none" className={sectionSpace}>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-48 gap-y-16">
            <div className="max-w-[44rem]">
              <h2 id="home-references-title" className={sectionTitle}>
                {c.referencesTitle}
              </h2>
              <p className="mt-16 text-lead text-ink-secondary">{c.referencesIntro}</p>
            </div>
            <ArrowLink href={pages.references[locale]}>{c.allReferences}</ArrowLink>
          </div>
          <ul className="mt-48 grid gap-24 lg:grid-cols-2">
            <li data-reveal="" className="row-span-2 grid grid-rows-subgrid gap-y-12 lg:col-span-2">
              <ReferenceCard
                story={featureStory}
                locale={locale}
                feature
                related={related(featureStory)}
              />
            </li>
            {otherStories.map((story) => (
              <li key={story.id} data-reveal="" className="row-span-2 grid grid-rows-subgrid gap-y-12">
                <ReferenceCard story={story} locale={locale} related={related(story)} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Insights (Simform) */}
      <Section
        ground="birch"
        aria-labelledby="home-insights-title"
        spacing="none"
        className={sectionSpace}
      >
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-48 gap-y-16">
            <h2 id="home-insights-title" className={sectionTitle}>
              {c.insightsTitle}
            </h2>
            <ArrowLink href={pages.insights[locale]}>
              {uiLabels[locale].allInsights}
            </ArrowLink>
          </div>
          <ul className="mt-48 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.id} data-reveal="">
                <ArticleCard post={post} locale={locale} />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Team-builder band on Frost, the same ground as How we work (owner choice, 17 Dec 2026; replaces Spruce) */}
      <Section
        ground="frost"
        id={ids.build}
        aria-labelledby={`${ids.build}-title`}
        spacing="none"
        className={cx(sectionSpace, "relative isolate overflow-hidden")}
      >
        <Container>
          <div className="mx-auto mb-48 max-w-[44rem] text-center">
            <h2 id={`${ids.build}-title`} tabIndex={-1} className="text-section text-ink-brand">
              {tb.title}
            </h2>
            <p className="mt-16 text-lead text-ink-secondary">{tb.intro}</p>
          </div>
          <TeamBuilder locale={locale} />
        </Container>
      </Section>

      <Section aria-labelledby="home-faq-title" spacing="none" className={sectionSpace}>
        <Container className="grid gap-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-96">
          <h2 id="home-faq-title" className={cx(sectionTitle, "lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-48))] lg:self-start")}>
            {c.faqTitle}
          </h2>
          <div className="grid gap-12">
            {c.faq.map((item) => (
              <details
                key={item.q}
                className="faq-item group rounded-panel border border-input/25 bg-surface transition-colors duration-(--motion-duration-base) open:border-input/40 open:bg-surface"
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
          <FaqSchema items={c.faq} />
        </Container>
      </Section>
    </>
  );
}
