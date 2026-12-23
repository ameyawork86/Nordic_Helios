import type { Metadata } from "next";
import Image from "next/image";
import { ArticleCard } from "@/components/blocks/article-card";
import { ProcessStepper } from "@/components/blocks/process-stepper";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { TeamBuilder } from "@/components/blocks/team-builder";
import { ArrowLink, Button, Container, Section } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { CheckPoint, FeatureMedia, FeatureRow, Rise, TagMarquee, type FeatureTag } from "@/components/ui/feature-rows";
import { ResponsiveHeroBanner } from "@/components/ui/responsive-hero-banner";
import {
  ArrowUp,
  Bug,
  CircleCheck,
  ClipboardList,
  FlaskConical,
  Infinity as InfinityIcon,
  Layers,
  Network,
  PanelsTopLeft,
  Palette,
  PiggyBank,
  Rocket,
  SearchCheck,
  Server,
  Smartphone,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { aiCopy } from "@/lib/content/ai-services";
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
 *   Hero banner (21st.dev "responsive-hero-banner", 22 Dec 2026, Benelux
 *     colour line): a toned Lapland photo on navy night, the H1 in two
 *     lines (the last sentence in oranje), the newest insight as the
 *     badge, and the proof figures in a glass row (they replace the
 *     separate proof strip on Navy)
 *   > What do you need? as three alternating feature rows (teams,
 *     consulting, AI; 21st.dev "feature-24", 21 Dec 2026): a photo with
 *     a decorative overlay beside the text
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

/** Splits the H1 before its last sentence: "A. B. C." gives ["A. B.", "C."]. */
function splitHeadline(h1: string): [string, string | undefined] {
  const m = h1.match(/^(.*[.!?])\s+(\S[^.!?]*[.!?]?)$/);
  return m ? [m[1], m[2]] : [h1, undefined];
}
const sectionTitle = "text-section text-ink-brand";
const rowTitle = "text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em] text-ink-brand";

/** Icon per team-builder role, for the role marquee. */
const roleIcon: Record<string, LucideIcon> = {
  "business-analyst": ClipboardList,
  "ux-designer": Palette,
  architect: Network,
  backend: Server,
  frontend: PanelsTopLeft,
  fullstack: Layers,
  mobile: Smartphone,
  tester: Bug,
  devops: InfinityIcon,
};

export function HomePage({ locale }: { locale: Locale }) {
  const c = homeCopy[locale];
  const tb = teamBuilderStrings[locale];
  const ai = aiCopy[locale];
  const roleTags: FeatureTag[] = tb.roleOptions.map((r) => ({ icon: roleIcon[r.value] ?? Layers, label: r.label }));
  const roleRows = [roleTags.slice(0, 3), roleTags.slice(3, 6), roleTags.slice(6)];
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

  const [titleLine1, titleLine2] = splitHeadline(c.h1);
  const latestPost = posts[0];

  return (
    <>
      <ResponsiveHeroBanner
        backgroundImageUrl="/images/aurora2.jpg"
        badge={
          latestPost
            ? { label: c.pillTag, text: latestPost.title[locale], href: postHref(latestPost, locale) }
            : undefined
        }
        title={titleLine1}
        titleLine2={titleLine2}
        description={<span lang={c.answerLang}>{c.answer}</span>}
        primary={{ label: c.primary, href: anchors.buildTeam[locale] }}
        secondary={{ label: c.secondary, href: pages.contact[locale] }}
        statsTitle={c.proofTitle}
        stats={c.proof}
      />

      {/* What do you need? Two intents (delivery plan, Website 1) and the P2 AI offer. */}
      <Section aria-labelledby="home-intents-title" spacing="none" className={sectionSpace}>
        <Container>
          <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-64">
            <h2 id="home-intents-title" className={sectionTitle}>
              {c.intentsTitle}
            </h2>
            <p className="max-w-[52ch] text-lead text-ink-secondary">{c.metaDescription}</p>
          </div>

          <div className="mt-48 grid gap-16 lg:mt-64 lg:gap-24">
            {/* Dedicated team: photo left with the roles drifting across it. */}
            <FeatureRow
              id={ids.teams}
              tone="frost"
              labelledBy={`${ids.teams}-title`}
              media={
                <FeatureMedia src="/images/teamlaptops.jpg">
                  <TagMarquee rows={roleRows} />
                </FeatureMedia>
              }
            >
              <Rise from="right" className="flex flex-col gap-12">
                <p className="w-fit rounded-pill border border-input/35 px-12 py-4 text-ui font-medium text-ink">
                  {c.heroCard.status}
                </p>
                <h3 id={`${ids.teams}-title`} className={rowTitle}>
                  {c.teamCard.title}
                </h3>
                <p className="max-w-[52ch] text-body text-ink-secondary">{c.teamCard.text}</p>
              </Rise>
              <ul className="sr-only" aria-label={c.rolesTitle}>
                {tb.roleOptions.map((role) => (
                  <li key={role.value}>{role.label}</li>
                ))}
              </ul>
              <Rise from="right" delay={100}>
                <ul className="grid gap-12">
                  <CheckPoint title={c.heroCard.leadRole}>{c.heroCard.leadText}</CheckPoint>
                  <CheckPoint title={c.heroCard.title}>{c.heroCard.teamRole}</CheckPoint>
                </ul>
              </Rise>
              <Rise from="right" delay={200}>
                <Button href={anchors.buildTeam[locale]} arrow>
                  {c.teamCard.link}
                </Button>
              </Rise>
            </FeatureRow>

            {/* Tech consulting: text left, photo right with the two goals. */}
            <FeatureRow
              id={ids.consulting}
              tone="birch"
              side="end"
              labelledBy={`${ids.consulting}-title`}
              media={
                <FeatureMedia src="/images/workshop.jpg">
                  <div className="flex h-full items-center justify-center p-24">
                    <div className="feature-glass">
                      {c.consultingGroups.map((g, i) => {
                        const Icon = i === 0 ? Rocket : PiggyBank;
                        return (
                          <div key={g.title} className="feature-option" data-selected={i === 0 || undefined}>
                            <span className="feature-option-icon">
                              <Icon className="size-16" strokeWidth={1.75} />
                            </span>
                            {g.title}
                          </div>
                        );
                      })}
                      <div className="flex flex-wrap gap-8 pt-4">
                        {c.consultingGroups[0].items.map((item) => (
                          <span key={item} className="feature-pill">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FeatureMedia>
              }
            >
              <Rise from="left" className="flex flex-col gap-12">
                <h3 id={`${ids.consulting}-title`} className={rowTitle}>
                  {c.consultingTitle}
                </h3>
                <p className="max-w-[52ch] text-body text-ink-secondary">{c.consultingCard.text}</p>
              </Rise>
              <div className="grid gap-24 sm:grid-cols-2">
                {c.consultingGroups.map((g, i) => (
                  <Rise key={g.title} from="left" delay={100 * (i + 1)}>
                    <h4 className="flex items-center gap-8 text-ui text-ink">
                      <CircleCheck className="size-[1.15em] shrink-0 text-ink-brand" strokeWidth={1.75} aria-hidden="true" />
                      {g.title}
                    </h4>
                    <ul className="mt-12 grid gap-8 ps-[calc(1.15em+var(--space-8))]">
                      {g.items.map((item) => (
                        <li key={item} className="text-body text-ink-secondary">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Rise>
                ))}
              </div>
              <Rise from="left" delay={300}>
                <Button href={pages.contact[locale]} variant="secondary" arrow>
                  {c.secondary}
                </Button>
              </Rise>
            </FeatureRow>

            {/* AI services on Navy: photo left with an AI prompt mockup. */}
            <FeatureRow
              tone="navy"
              labelledBy="home-ai-title"
              media={
                <FeatureMedia src="/images/dashlaptop.jpg">
                  <div className="flex h-full items-center justify-center p-24">
                    <div className="feature-glass">
                      <div className="flex flex-wrap justify-center gap-8">
                        {ai.steps.slice(0, 3).map((s, i) => {
                          const Icon = [SearchCheck, Target, FlaskConical][i];
                          return (
                            <span key={s.title} className="feature-pill">
                              <Icon className="size-[1.1em]" strokeWidth={1.75} />
                              {s.title}
                            </span>
                          );
                        })}
                      </div>
                      <div className="feature-prompt">
                        <Sparkles className="size-16 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{ai.items[2].title}</span>
                        <span className="feature-caret" />
                        <span className="feature-send">
                          <ArrowUp className="size-16" strokeWidth={2} />
                        </span>
                      </div>
                    </div>
                  </div>
                </FeatureMedia>
              }
            >
              <Rise from="right" className="flex flex-col gap-12">
                <p className="w-fit rounded-pill border border-ink-secondary-on-deep/50 px-12 py-4 text-ui font-medium text-ink-secondary-on-deep">
                  {c.aiTag}
                </p>
                <h3 id="home-ai-title" className={cx(rowTitle, "text-ink-on-deep")}>
                  {c.aiStrip.title}
                </h3>
                <p className="max-w-[52ch] text-body text-ink-secondary-on-deep">{c.aiStrip.text}</p>
              </Rise>
              <Rise from="right" delay={100}>
                <ul className="grid gap-12">
                  {[ai.items[2], ai.items[5]].map((item) => (
                    <CheckPoint key={item.title} title={item.title} dark>
                      {item.text}
                    </CheckPoint>
                  ))}
                </ul>
              </Rise>
              <Rise from="right" delay={200}>
                <Button href={pages.aiServices[locale]} variant="secondary" arrow>
                  {c.aiLink}
                </Button>
              </Rise>
            </FeatureRow>
          </div>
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
