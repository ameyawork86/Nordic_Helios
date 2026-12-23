import NextLink from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Button, containerClass } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { ArrowRightIcon } from "@/components/ui/icons";
import { TeamOrbit, type HeroCard } from "./team-orbit";

export type { HeroCard };

/*
 * Hero blocks (redesign 17 Dec 2026, Proposed; owner choice "Light +
 * aurora"). Sources, checked 17 Dec 2026: announcement pill above the H1
 * (https://www.gladia.io/, https://linear.app/), product-style panel with a
 * live product-style panel (https://nodal.io/, see team-orbit.tsx), soft
 * moving gradient field (21st.dev
 * "bg-gredient").
 *
 * The authored moment of the page is the H1: its words rise from behind a
 * clip, one after another. The words are in the HTML from the first byte
 * (only translate animates), so the H1 is never hidden from assistive tech
 * and never waits for script. Under reduced motion the reveal token is 0.
 */

/** Helios daylight treatment, used on Navy (reference covers, CTA band). */
export function SunGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cx("pointer-events-none absolute aspect-square rounded-full", className)}
      style={{
        background:
          "radial-gradient(circle at center, color-mix(in srgb, var(--color-decor-sun-halo) 70%, transparent) 0%, color-mix(in srgb, var(--color-decor-sun-core) 55%, transparent) 26%, color-mix(in srgb, var(--color-decor-sun-core) 18%, transparent) 46%, transparent 68%)",
        mixBlendMode: "screen",
      }}
    />
  );
}

/**
 * Soft light behind an inner-page hero (Benelux line, 22 Dec 2026: the
 * logo blue and the amber and oranje sun, as on Helios Benelux). Decoration only.
 * `quiet` lowers it for inner pages.
 */
export function AuroraField({ quiet = false }: { quiet?: boolean }) {
  const blob = (style: CSSProperties) => (
    <span className="aurora-blob" style={quiet ? { ...style, opacity: 0.32 } : style} />
  );
  return (
    <div aria-hidden="true" className="aurora-field">
      {blob({
        width: "46vw",
        height: "34vw",
        left: "-8vw",
        top: "-10vw",
        background: "color-mix(in srgb, var(--color-ref-logo-blue) 34%, transparent)",
        "--drift": "28s",
        "--dx": "8%",
        "--dy": "6%",
      } as CSSProperties)}
      {blob({
        width: "40vw",
        height: "30vw",
        left: "30vw",
        top: "-14vw",
        background: "color-mix(in srgb, var(--color-decor-sun-halo) 26%, transparent)",
        "--drift": "34s",
        "--dx": "-6%",
        "--dy": "8%",
      } as CSSProperties)}
      {blob({
        width: "30vw",
        height: "30vw",
        right: "-6vw",
        top: "2vw",
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--color-decor-sun-halo) 70%, transparent), color-mix(in srgb, var(--color-decor-sun-core) 30%, transparent) 60%, transparent 72%)",
        "--drift": "22s",
        "--dx": "-5%",
        "--dy": "5%",
      } as CSSProperties)}
    </div>
  );
}

/** Splits a heading into words that rise in turn (see .line-reveal). */
export function RisingWords({ text, startIndex = 0 }: { text: string; startIndex?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="line-reveal inline-block align-top">
            <span style={{ "--i": i + startIndex } as CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

type HeroProps = {
  title: string;
  lead: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Announcement pill above the H1, linking to real content. */
  pill?: { tag: string; label: string; href: string };
  card: HeroCard;
  /** Content in the Navy band below the hero, for example the proof strip. */
  children?: ReactNode;
};

export function Hero({ title, lead, primary, secondary, pill, card, children }: HeroProps) {
  return (
    <section
      data-ground="paper"
      className="relative isolate -mt-(--site-header-height) overflow-x-clip bg-surface-page pt-[calc(var(--site-header-height)+var(--space-32))] text-ink lg:pt-[calc(var(--site-header-height)+var(--space-48))]"
    >
      <AuroraField />
      <div className={cx(containerClass, "relative")}>
        <div className="grid gap-48 pb-64 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-64 lg:pb-96">
          <div className="min-w-0 self-center py-16 lg:py-48">
            {pill && (
              <NextLink
                href={pill.href}
                className="fade-rise group inline-flex max-w-full items-center gap-8 rounded-pill border border-input/25 bg-surface/70 py-4 pr-12 pl-4 text-ui text-ink transition-colors duration-(--motion-duration-fast) hover:border-input/60"
              >
                <span className="shrink-0 rounded-pill bg-surface-deep px-8 py-4 text-ui whitespace-nowrap text-ink-on-deep">
                  {pill.tag}
                </span>
                <span className="min-w-0 truncate font-regular">
                  {pill.label}
                </span>
                <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-expo) group-hover:translate-x-4" />
              </NextLink>
            )}
            <h1 className="mt-24 max-w-[19ch] text-hero text-ink-brand">
              <RisingWords text={title} />
            </h1>
            <p
              className="fade-rise mt-24 max-w-[54ch] text-lead text-pretty text-ink-secondary"
              style={{ "--delay": "350ms" } as CSSProperties}
            >
              {lead}
            </p>
            <div
              className="fade-rise mt-32 flex flex-wrap gap-12"
              style={{ "--delay": "450ms" } as CSSProperties}
            >
              <Button href={primary.href} arrow>
                {primary.label}
              </Button>
              {secondary && (
                <Button href={secondary.href} variant="secondary">
                  {secondary.label}
                </Button>
              )}
            </div>
          </div>
          <TeamOrbit card={card} />
        </div>
      </div>
      {children && (
        <div data-ground="navy" className="relative bg-surface-deep text-ink-on-deep">
          <div className={containerClass}>{children}</div>
        </div>
      )}
    </section>
  );
}

/**
 * Inner-page hero: quiet aurora, optional breadcrumbs, a large H1 and an
 * intro. `aside` sits to the right on wide screens (for example a stat row).
 */
export function PageHero({
  title,
  intro,
  before,
  aside,
  className,
  titleLang,
}: {
  title: string;
  /** Marks an English title on a Finnish page (PRD 8.5). */
  titleLang?: "en";
  intro?: ReactNode;
  before?: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <section
      data-ground="paper"
      className={cx(
        "relative isolate -mt-(--site-header-height) bg-surface-page pt-[calc(var(--site-header-height)+var(--space-48))] pb-48 text-ink lg:pt-[calc(var(--site-header-height)+var(--space-64))] lg:pb-64",
        className,
      )}
    >
      <AuroraField quiet />
      <div className={cx(containerClass, "relative")}>
        {before}
        <div
          className={cx(
            "grid gap-32",
            Boolean(aside) && "lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-64",
          )}
        >
          <div className="min-w-0">
            <h1 lang={titleLang} className="max-w-[18ch] text-hero text-ink-brand">
              <RisingWords text={title} />
            </h1>
            {intro && (
              <p
                className="fade-rise mt-24 max-w-[60ch] text-lead text-ink-secondary"
                style={{ "--delay": "250ms" } as CSSProperties}
              >
                {intro}
              </p>
            )}
          </div>
          {aside && (
            <div className="fade-rise min-w-0" style={{ "--delay": "350ms" } as CSSProperties}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
