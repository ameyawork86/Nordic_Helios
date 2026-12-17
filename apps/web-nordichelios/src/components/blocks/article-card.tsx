import Image from "next/image";
import NextLink from "next/link";
import { cx } from "@/components/ui/cx";
import { ArrowRightIcon } from "@/components/ui/icons";
import { insightsUi, postHref, type PostMeta } from "@/lib/content/insights";
import type { Locale } from "@/lib/i18n";

/*
 * Article card (PRD 6.7.2). Topic, title, standfirst, date and reading
 * time. The whole card is clickable through the title link (one tab stop).
 *
 * Redesign 17 Dec 2026 (Proposed), after https://www.simform.com/blog/ and
 * https://www.thegatewaycorp.com/newsroom (checked 17 Dec 2026): a cover
 * photo (self-hosted stock, decorative), the topic above the title, the
 * meta line under it and a round arrow badge. `feature` is the wide
 * "cover story" layout for the newest post.
 */
export function ArticleCard({
  post,
  locale,
  headingLevel = "h3",
  feature = false,
}: {
  post: PostMeta;
  locale: Locale;
  headingLevel?: "h2" | "h3";
  feature?: boolean;
}) {
  const ui = insightsUi[locale];
  const Heading = headingLevel;
  return (
    <article
      data-surface="light"
      className={cx(
        "card group relative flex h-full flex-col rounded-feature border border-input/20 bg-surface text-ink transition-[border-color,box-shadow] duration-(--motion-duration-base) ease-(--motion-ease-out) hover:border-input/40 hover:shadow-lift",
        feature && "lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]",
      )}
    >
      <div
        className={cx(
          "media-zoom relative overflow-hidden rounded-t-[calc(var(--radius-feature)-1px)] bg-surface-cool",
          feature
            ? "aspect-[16/9] lg:aspect-auto lg:min-h-[24rem] lg:rounded-r-none lg:rounded-l-[calc(var(--radius-feature)-1px)]"
            : "aspect-[16/10]",
        )}
      >
        <Image
          src={post.image}
          alt=""
          fill
          sizes={feature ? "(width >= 64rem) 44rem, 100vw" : "(width >= 64rem) 24rem, (width >= 40rem) 50vw, 100vw"}
          className="object-cover"
        />
      </div>
      <div className={cx("flex flex-1 flex-col gap-12 p-24", feature && "lg:justify-center lg:p-48")}>
        <p className="text-ui text-ink-meta">{post.topic[locale]}</p>
        <Heading
          className={cx(
            "wrap-break-word text-ink-brand",
            feature ? "text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.12] tracking-[-0.025em]" : "text-h3",
          )}
        >
          <NextLink
            href={postHref(post, locale)}
            className="card-link rounded-control decoration-1 underline-offset-[0.15em] group-hover:underline"
          >
            {post.title[locale]}
          </NextLink>
        </Heading>
        <p className={cx("text-body text-ink-secondary", feature ? "line-clamp-4" : "line-clamp-3")}>
          {post.standfirst[locale]}
        </p>
        <div className="mt-auto flex items-center justify-between gap-16 pt-12">
          <p className="text-ui font-regular text-ink-meta">
            <span>{ui.date}</span>
            <span aria-hidden="true" className="mx-8 inline-block size-[3px] rounded-full bg-current align-middle" />
            <span>{post.readingTime[locale]}</span> <span className="sr-only">[Demo]</span>
          </p>
          <span
            aria-hidden="true"
            className="arrow-badge grid size-[2.75rem] shrink-0 place-items-center rounded-full border border-input/40 text-ink-brand"
          >
            <ArrowRightIcon className="size-16" />
          </span>
        </div>
      </div>
    </article>
  );
}
