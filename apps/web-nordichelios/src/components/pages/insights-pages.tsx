import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/blocks/breadcrumbs";
import { CtaBand } from "@/components/blocks/cta-band";
import { PageHero } from "@/components/blocks/hero";
import { InBrief } from "@/components/blocks/in-brief";
import { InsightsBrowser } from "@/components/blocks/insights-browser";
import { ReadingProgress } from "@/components/blocks/reading-progress";
import { ReferenceCard } from "@/components/blocks/reference-card";
import { Container, Section, Tag } from "@/components/ui";
import { ExternalIcon } from "@/components/ui/icons";
import { bodies, headingsOf, type BodyBlock } from "@/lib/content/insights-bodies";
import { insightsUi, postHref, type PostMeta } from "@/lib/content/insights";
import { stories } from "@/lib/content/references";
import { prototypeLabel, type Locale, locales, uiLabels } from "@/lib/i18n";
import { anchors, pages, languageAlternates } from "@/lib/routes";

/*
 * Insights listing (PRD 6.7.2) and article page (6.7.3, wireframe 7.7).
 * Article pages: Paper ground, no hero. TOC from body H2s only: sticky
 * column from lg, a <details> block below lg. Finnish pages show the
 * Finnish title, standfirst and takeaways, and the English body under
 * "Suomenkielinen teksti tulossa" (6.7.1 rule 2). Cross-brand links: the
 * attribution link (with its SourceList entry) plus at most one related
 * reference (6.7.3).
 */

const cta: Record<Locale, { title: string; text: string; button: string }> = {
  en: {
    title: "Ready to build your team?",
    text: "Tell us which roles you need and when you want to start.",
    button: "Build your team",
  },
  fi: {
    title: "Valmis kokoamaan tiimisi?",
    text: "Kerro, mitä rooleja tarvitset ja milloin haluat aloittaa.",
    button: "Kokoa tiimisi",
  },
  sv: { title: "Redo att bygga ditt team?", text: "Berätta vilka roller du behöver och när du vill starta.", button: "Bygg ditt team" },
  nb: { title: "Klar til å bygge teamet ditt?", text: "Fortell oss hvilke roller du trenger og når du vil starte.", button: "Bygg teamet ditt" },
  da: { title: "Klar til at bygge dit team?", text: "Fortæl os, hvilke roller du har brug for, og hvornår du vil starte.", button: "Byg dit team" },
};

const suffix = (locale: Locale) => prototypeLabel[locale];

export function insightsMetadata(locale: Locale): Metadata {
  const ui = insightsUi[locale];
  return {
    title: { absolute: `${ui.title} | Nordic Helios (${suffix(locale)})` },
    description: ui.intro,
    alternates: { canonical: pages.insights[locale], languages: languageAlternates("insights") },
  };
}

export function InsightsListing({ locale }: { locale: Locale }) {
  const ui = insightsUi[locale];
  const c = cta[locale];
  return (
    <>
      <PageHero
        title={ui.title}
        intro={ui.intro}
        before={
          <Breadcrumbs
            label={ui.breadcrumb}
            items={[{ label: ui.home, href: pages.home[locale] }, { label: ui.title }]}
          />
        }
      />
      <Section ground="paper" spacing="none" className="pb-96 lg:pb-[8rem]">
        <Container>
          <InsightsBrowser locale={locale} />
        </Container>
      </Section>
      <CtaBand
        id="insights-cta"
        title={c.title}
        text={c.text}
        action={{ label: c.button, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}

export function articleMetadata(post: PostMeta, locale: Locale): Metadata {
  return {
    title: { absolute: `${post.title[locale]} | Nordic Helios (${suffix(locale)})` },
    description: post.standfirst[locale],
    alternates: { canonical: postHref(post, locale), languages: { ...Object.fromEntries(locales.map((l) => [l, postHref(post, l)])), "x-default": postHref(post, "en") } },
  };
}

function Block({ block }: { block: BodyBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="mt-48 text-ink-brand">
          {block.text}
        </h2>
      );
    case "p":
      return <p className="mt-16">{block.text}</p>;
    case "ul":
      return (
        <ul className="mt-16 grid list-disc gap-8 pl-24 marker:text-ink-brand">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "quote":
      // Pull quote: display 500, Navy, on a Frost panel with a quote mark, with a source (redesign).
      return (
        <figure className="my-48 rounded-feature bg-surface-cool p-32">
          <svg
            viewBox="0 0 32 24"
            aria-hidden="true"
            className="mb-16 h-24 w-32 text-ink-brand"
            fill="currentColor"
          >
            <path d="M0 24V14C0 6 4 1 12 0l1.5 3C8.5 4.5 6.5 7.5 6.5 11H12v13H0Zm18 0V14c0-8 4-13 12-14l1.5 3c-5 1.5-7 4.5-7 8H30v13H18Z" />
          </svg>
          <blockquote className="font-display text-h3 font-medium text-ink-brand md:text-[1.5rem] md:leading-[1.3]">
            <p>{block.text}</p>
          </blockquote>
          <figcaption className="mt-12 text-ui font-regular text-ink-meta">
            {block.source}
          </figcaption>
        </figure>
      );
  }
}

export function ArticlePage({ post, locale }: { post: PostMeta; locale: Locale }) {
  const ui = insightsUi[locale];
  const c = cta[locale];
  const body = bodies[post.id];
  const toc = headingsOf(body);
  const story = post.relatedStory ? stories.find((s) => s.id === post.relatedStory) : undefined;
  const bodyLang = locale !== "en" ? "en" : undefined;

  const tocList = (
    <ol className="grid gap-4">
      {toc.map((h, i) => (
        <li key={h.id} lang={bodyLang}>
          <a
            href={`#${h.id}`}
            className="flex min-h-control gap-8 rounded-control py-4 text-body text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
          >
            <span aria-hidden="true" className="text-ink-meta no-underline">
              {i + 1}.
            </span>
            <span className="min-w-0">{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <ReadingProgress targetId="article" />
      <article id="article">
        <Section ground="paper" className="pb-48 lg:pb-64">
          <Container>
            <Breadcrumbs
              label={ui.breadcrumb}
              items={[
                { label: ui.home, href: pages.home[locale] },
                { label: ui.title, href: pages.insights[locale] },
                { label: post.title[locale] },
              ]}
            />
            <div className="max-w-[calc(var(--space-96)*8+var(--space-48))]">
              <p>
                <Tag>{post.topic[locale]}</Tag>
              </p>
              <h1 className="mt-16 text-section text-ink-brand">{post.title[locale]}</h1>
              <p className="mt-24 text-lead text-ink-secondary">
                {post.standfirst[locale]}
              </p>
              <p className="mt-16 text-ui font-regular text-ink-meta">
                {ui.byline} · <time>{ui.date}</time> · {post.readingTime[locale]}{" "}
                <span className="sr-only">[Demo]</span>
              </p>
              <p
                data-surface="light"
                className="mt-24 rounded-control bg-panel-attribution p-16 text-body text-ink"
              >
                {ui.adaptedFrom}{" "}
                <a
                  href={post.source.href}
                  className="rounded-control text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                >
                  <span lang="en">{post.source.title}</span>
                  {ui.inEnglish && ` ${ui.inEnglish}`}
                  <span className="sr-only"> {ui.opensSite}</span>
                  <ExternalIcon className="ml-4 inline size-16 align-[-0.15em]" />
                </a>
              </p>
            </div>

            <div className="relative mt-48 aspect-[16/9] overflow-hidden rounded-feature bg-surface-cool md:aspect-[21/9]">
              <Image
                src={post.image}
                alt=""
                fill
                priority
                sizes="(width >= 80rem) 75rem, 100vw"
                className="object-cover"
              />
            </div>

            <div className="mt-48 grid gap-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-48">
              {toc.length >= 3 && (
                <nav
                  aria-label={ui.toc}
                  className="hidden lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-24))] lg:block lg:self-start"
                >
                  <p className="mb-8 text-ui text-ink">{ui.toc}</p>
                  {tocList}
                </nav>
              )}
              <div className="min-w-0 lg:col-start-2">
                <InBrief title={ui.inBrief} points={post.takeaways[locale]} />
                {toc.length >= 3 && (
                  <details className="group mt-24 rounded-control border border-input/40 bg-surface lg:hidden">
                    <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-8 rounded-control px-16 text-ui text-ink [&::-webkit-details-marker]:hidden">
                      {ui.toc}
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="size-16 transition-transform duration-(--motion-duration-fast) group-open:rotate-180"
                        style={{ strokeWidth: "var(--icon-stroke)" }}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </summary>
                    <nav aria-label={ui.toc} className="px-16 pb-16">
                      {tocList}
                    </nav>
                  </details>
                )}

                {locale !== "en" && (
                  <p className="mt-32 rounded-control border border-dashed border-input p-16 text-ui text-ink">
                    {ui.fiNote} {uiLabels[locale].review}
                  </p>
                )}

                <div lang={bodyLang} className="mt-16 max-w-measure text-body">
                  {body.map((block, i) => (
                    <Block key={i} block={block} />
                  ))}
                </div>

                <section aria-labelledby="sources-title" className="mt-48 max-w-measure">
                  <h2 id="sources-title" className="text-h3 text-ink-brand">
                    {ui.sources}
                  </h2>
                  <ol className="mt-12 grid list-decimal gap-8 pl-24 text-body">
                    <li>
                      <a
                        href={post.source.href}
                        lang="en"
                        className="rounded-control text-link underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                      >
                        {post.source.title}
                        <span className="sr-only"> {ui.opensSite}</span>
                      </a>
                      <span className="text-ink-secondary">
                      , {ui.sourcePublisher}, {post.source.date}
                      </span>
                    </li>
                  </ol>
                </section>

                {/* AuthorCard: organisation author, no photo (D24) */}
                <section
                  aria-label={ui.author}
                  data-surface="light"
                  className="mt-48 flex max-w-measure gap-16 rounded-control border border-input/40 bg-surface p-24"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-48 shrink-0 place-items-center rounded-full bg-surface-deep font-display text-ui text-ink-on-deep"
                  >
                    NH
                  </span>
                  <div>
                    <p className="text-ui text-ink">{ui.author}</p>
                    <p className="mt-4 text-body text-ink-secondary">{ui.authorNote}</p>
                  </div>
                </section>
              </div>
            </div>
          </Container>
        </Section>
      </article>

      {story && (
        <Section
          ground="paper"
          aria-labelledby="related-title"
          className="border-t border-input/40"
        >
          <Container>
            <h2 id="related-title" className="text-ink-brand">
              {ui.relatedReference}
            </h2>
            <ul className="mt-24 grid gap-24 sm:grid-cols-2 lg:grid-cols-3">
              <li className="row-span-2 grid grid-rows-subgrid gap-y-12">
                <ReferenceCard story={story} locale={locale} />
              </li>
            </ul>
          </Container>
        </Section>
      )}

      <CtaBand
        id="article-cta"
        title={c.title}
        text={c.text}
        action={{ label: c.button, href: anchors.buildTeam[locale] }}
      />
    </>
  );
}
