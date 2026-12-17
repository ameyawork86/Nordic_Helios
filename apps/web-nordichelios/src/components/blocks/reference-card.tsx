import Image from "next/image";
import NextLink from "next/link";
import { useId } from "react";
import { TextLink } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { ArrowRightIcon, ExternalIcon } from "@/components/ui/icons";
import { referenceUi, storyHref, type Story } from "@/lib/content/references";
import type { Locale } from "@/lib/i18n";

/*
 * Reference card (PRD 6.3.3, CaseStudyCard "reference" mode).
 *
 * Redesign 17 Dec 2026 (Proposed), after https://thoughtbot.com/case-studies
 * (checked 17 Dec 2026): a photo cover, the industry on the photo, the
 * outcome as the title, the result figure large, and a round arrow badge
 * that fills on hover. Photos are self-hosted stock and decorative (alt "")
 * [Demo]: they are not the client's imagery. The card itself stays still
 * under the pointer; the photo zooms inside its frame.
 *
 * `feature` lays the card out wide (photo left, text right) for the first
 * story on a page.
 *
 * Structure (6.3.7): an <article> with an H2 or H3. One link covers the
 * card (.card-link). The related-article link sits below the card, as a
 * separate tab stop.
 */

export function ReferenceCard({
  story,
  locale,
  related,
  headingLevel = "h3",
  feature = false,
  priority = false,
}: {
  story: Story;
  locale: Locale;
  related?: { href: string; title: string };
  headingLevel?: "h2" | "h3";
  feature?: boolean;
  priority?: boolean;
}) {
  const ui = referenceUi[locale];
  const titleId = useId();
  const Heading = headingLevel;
  return (
    // display: contents, so the card and the related link sit in the
    // parent <li> subgrid and align across a row.
    <div className="contents">
      <article
        data-surface="light"
        className={cx(
          "card group relative flex flex-col rounded-feature border border-input/20 bg-surface text-ink transition-[border-color,box-shadow] duration-(--motion-duration-base) ease-(--motion-ease-out) hover:border-input/40 hover:shadow-lift",
          feature && "lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
        )}
      >
        <div
          className={cx(
            "media-zoom relative overflow-hidden rounded-t-[calc(var(--radius-feature)-1px)] bg-surface-cool",
            feature
              ? "aspect-[16/10] lg:aspect-auto lg:min-h-[28rem] lg:rounded-r-none lg:rounded-l-[calc(var(--radius-feature)-1px)]"
              : "aspect-[16/10]",
          )}
        >
          <Image
            src={story.image}
            alt=""
            fill
            priority={priority}
            sizes={feature ? "(width >= 64rem) 40rem, 100vw" : "(width >= 64rem) 24rem, (width >= 40rem) 50vw, 100vw"}
            className="object-cover"
          />
          <p className="absolute top-16 left-16 rounded-pill border border-input/20 bg-surface px-12 py-4 text-ui text-ink-brand shadow-lift">
            {story.industry[locale]}
          </p>
        </div>

        <div className={cx("flex flex-1 flex-col gap-12 p-24", feature && "lg:gap-16 lg:p-48")}>
          <p className="text-ui font-regular text-ink-meta">{story.client[locale]}</p>
          <Heading
            id={titleId}
            className={cx(
              "wrap-break-word text-ink-brand",
              feature ? "text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em]" : "text-h3",
            )}
          >
            {story.title[locale]}
          </Heading>
          <p className="text-body text-ink-secondary">{story.challenge[locale]}</p>

          {story.outcome.kind === "metric" ? (
            <p className="mt-4 flex flex-wrap items-baseline gap-x-12 gap-y-4 border-t border-input/20 pt-16">
              <span
                className={cx(
                  "font-display font-semibold tracking-[-0.03em] text-ink-brand tabular-nums",
                  feature ? "text-[clamp(2.5rem,2rem+2vw,3.75rem)] leading-none" : "text-proof",
                )}
              >
                {story.outcome.figure}
              </span>
              <span className="text-body text-ink">{story.outcome.label[locale]}</span>
              <span className="text-ui font-regular text-ink-meta">[Demo]</span>
            </p>
          ) : (
            <p className="mt-4 border-t border-input/20 pt-16 text-body text-ink">
              <span className="font-semibold text-ink-brand">{ui.outcome}: </span>
              {story.outcome.text[locale]}
            </p>
          )}

          <ul aria-label={ui.techLabel} className="flex flex-wrap gap-8">
            {story.tech.map((t, i) => (
              <li
                key={i}
                className="rounded-pill border border-input/35 px-12 py-4 text-ui font-regular text-ink-meta"
              >
                {t}
              </li>
            ))}
          </ul>

          <p className="text-ui font-regular text-ink-meta">
            {ui.disclosure}. {ui.attribution}.
          </p>

          <p className="mt-auto pt-12">
            <NextLink
              href={storyHref}
              aria-describedby={titleId}
              className="card-link flex max-w-full items-center justify-between gap-16 rounded-control text-button wrap-break-word text-link"
            >
              <span className="min-w-0 underline decoration-1 underline-offset-[0.15em] group-hover:decoration-2">
                {ui.linkLabel}
                <span className="sr-only"> {ui.linkHidden}</span>
                <ExternalIcon className="ml-4 inline size-16 align-[-0.15em]" />
              </span>
              <span
                aria-hidden="true"
                className="arrow-badge grid size-[2.75rem] shrink-0 place-items-center rounded-full border border-input/40 text-ink-brand"
              >
                <ArrowRightIcon className="size-16" />
              </span>
            </NextLink>
          </p>
        </div>
      </article>
      {related && (
        <p className="px-4 text-body">
          <span className="text-ink-secondary">{ui.relatedArticle} </span>
          <TextLink href={related.href}>{related.title}</TextLink>
        </p>
      )}
    </div>
  );
}
