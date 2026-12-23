"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/blocks/article-card";
import { cx } from "@/components/ui/cx";
import { posts } from "@/lib/content/insights";
import type { Locale } from "@/lib/i18n";

/*
 * Insights listing body (Proposed, redesign 17 Dec 2026; after
 * https://www.simform.com/blog/ and https://www.thegatewaycorp.com/newsroom,
 * checked 17 Dec 2026).
 *
 * - Topic filter: toggle buttons (aria-pressed). "All" shows the newest
 *   post as a wide cover story and the rest in a grid; a topic shows its
 *   posts in the grid. A polite live region says how many posts show.
 * - Without script every post is listed (the default "All" state is the
 *   server render).
 */

const ui: Record<
  Locale,
  {
    filterLabel: string;
    all: string;
    count: (n: number) => string;
    empty: string;
    reset: string;
  }
> = {
  en: {
    filterLabel: "Filter by topic",
    all: "All topics",
    count: (n) => (n === 1 ? "1 article" : `${n} articles`),
    empty: "No articles on this topic yet.",
    reset: "Show all topics",
  },
  // Drafts [FI review].
  fi: {
    filterLabel: "Suodata aiheen mukaan",
    all: "Kaikki aiheet",
    count: (n) => (n === 1 ? "1 artikkeli" : `${n} artikkelia`),
    empty: "Tästä aiheesta ei ole vielä artikkeleita.",
    reset: "Näytä kaikki aiheet",
  },
  sv: {
    filterLabel: "Filtrera efter ämne",
    all: "Alla ämnen",
    count: (n) => (n === 1 ? "1 artikel" : `${n} artiklar`),
    empty: "Inga artiklar om det här ämnet ännu.",
    reset: "Visa alla ämnen",
  },
  nb: {
    filterLabel: "Filtrer etter tema",
    all: "Alle temaer",
    count: (n) => (n === 1 ? "1 artikkel" : `${n} artikler`),
    empty: "Ingen artikler om dette temaet ennå.",
    reset: "Vis alle temaer",
  },
  da: {
    filterLabel: "Filtrer efter emne",
    all: "Alle emner",
    count: (n) => (n === 1 ? "1 artikel" : `${n} artikler`),
    empty: "Ingen artikler om dette emne endnu.",
    reset: "Vis alle emner",
  },
};

export function InsightsBrowser({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const [topic, setTopic] = useState<string | null>(null);
  const topics = Array.from(new Set(posts.map((p) => p.topic[locale])));
  const shown = topic ? posts.filter((p) => p.topic[locale] === topic) : posts;
  const [cover, ...grid] = topic ? [undefined, ...shown] : shown;

  const chip = (label: string, value: string | null) => (
    <li key={label}>
      <button
        type="button"
        aria-pressed={topic === value}
        onClick={() => setTopic(value)}
        className={cx(
          "inline-flex min-h-control cursor-pointer items-center rounded-pill border px-16 text-ui transition-colors duration-(--motion-duration-base) ease-(--motion-ease-out)",
          topic === value
            ? "border-action-secondary bg-surface-deep text-ink-on-deep"
            : "border-input/35 bg-surface text-ink hover:border-action-secondary",
        )}
      >
        {label}
      </button>
    </li>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-16">
        <ul aria-label={t.filterLabel} className="flex flex-wrap gap-8">
          {chip(t.all, null)}
          {topics.map((name) => chip(name, name))}
        </ul>
        <p aria-live="polite" className="text-ui font-regular text-ink-meta">
          {t.count(shown.length)}
        </p>
      </div>

      {cover && (
        <div className="mt-32">
          <ArticleCard post={cover} locale={locale} headingLevel="h2" feature />
        </div>
      )}

      {grid.length > 0 ? (
        <ul
          className={cx(
            "mt-24 grid gap-24 sm:grid-cols-2",
            grid.length >= 3 && "lg:grid-cols-3",
          )}
        >
          {grid.map((post) => (
            <li key={post!.id} className="fade-rise">
              <ArticleCard post={post!} locale={locale} headingLevel="h2" />
            </li>
          ))}
        </ul>
      ) : (
        !cover && (
          <div className="mt-32 rounded-feature border border-dashed border-input/50 p-48 text-center">
            <p className="text-body text-ink">{t.empty}</p>
            <button
              type="button"
              onClick={() => setTopic(null)}
              className="mt-12 inline-flex min-h-control items-center rounded-control text-button text-link underline decoration-1 underline-offset-[0.15em]"
            >
              {t.reset}
            </button>
          </div>
        )
      )}
    </div>
  );
}
