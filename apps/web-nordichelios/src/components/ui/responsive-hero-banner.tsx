import Image from "next/image";
import NextLink from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { RisingWords, SunGlow } from "@/components/blocks/hero";
import type { ProofItem } from "@/components/blocks/proof-strip";
import { Button } from "./button";
import { cx } from "./cx";
import { ArrowRightIcon } from "./icons";
import { containerClass } from "./layout";

/*
 * Responsive hero banner (home, 22 Dec 2026, project owner). Ported from the
 * 21st.dev "responsive-hero-banner" to the Nordic token system, in the
 * Helios Benelux colour line (navy night, oranje accent, sun glow).
 *
 * Changes from the source:
 * - No built-in header or mobile menu: the site header sits over the
 *   banner and turns light while it is over it (site-header.tsx).
 * - The partner logo row becomes the proof figures (group facts sheet).
 *   The site names no clients, so no logos are invented.
 * - Poppins and the site Button instead of Instrument Serif and pills.
 * - Entrances reuse the site motion (RisingWords, .fade-rise), which
 *   resolve to 0 under reduced motion.
 * - A real <Image> (priority, it is the LCP) instead of a CSS background,
 *   toned towards navy so white text stays above 4.5:1 over it.
 */

export type HeroBannerProps = {
  /** Decorative background photo from /public. */
  backgroundImageUrl: string;
  /** Announcement pill above the H1. Link to real content only. */
  badge?: { label: string; text: string; href: string };
  /** First line of the H1. */
  title: string;
  /** Second line of the H1, in the oranje accent. */
  titleLine2?: string;
  description: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Heading over the figure row (replaces the partner logo row). */
  statsTitle?: string;
  stats?: ProofItem[];
  /** id for the H1, so the section can be labelled by it. */
  titleId?: string;
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function Figure({ item }: { item: ProofItem }) {
  if (item.countTo === undefined) return <>{item.figure}</>;
  return (
    <>
      <span aria-hidden="true">
        <span data-countup={item.countTo}>{item.countTo}</span>
        {item.suffix}
      </span>
      <span className="sr-only">{item.figure}</span>
    </>
  );
}

export function ResponsiveHeroBanner({
  backgroundImageUrl,
  badge,
  title,
  titleLine2,
  description,
  primary,
  secondary,
  statsTitle,
  stats,
  titleId = "hero-title",
}: HeroBannerProps) {
  const line1Words = title.split(" ").length;
  return (
    <section
      data-ground="navy"
      aria-labelledby={titleId}
      className="hero-banner relative isolate -mt-(--site-header-height) flex min-h-[100svh] flex-col overflow-hidden bg-surface-deep text-ink-on-deep"
    >
      <Image
        src={backgroundImageUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        className="hero-banner__image object-cover"
      />
      <div aria-hidden="true" className="hero-banner__shade" />
      <SunGlow className="bottom-[-38vw] left-1/2 w-[min(78vw,64rem)] -translate-x-1/2 opacity-80 lg:bottom-[-30vw]" />

      <div
        className={cx(
          containerClass,
          "relative flex flex-1 flex-col justify-center pt-[calc(var(--site-header-height)+var(--space-48))] pb-48 lg:pt-[calc(var(--site-header-height)+var(--space-64))] lg:pb-64",
        )}
      >
        <div className="mx-auto w-full max-w-[52rem] text-center">
          {badge && (
            <NextLink
              href={badge.href}
              data-surface="dark"
              className="hero-glass fade-rise group mb-24 inline-flex max-w-full items-center gap-12 rounded-pill py-8 pr-16 pl-8 text-ui text-ink-on-deep"
            >
              <span className="shrink-0 rounded-pill bg-surface px-8 py-4 text-ui whitespace-nowrap text-ink-brand">
                {badge.label}
              </span>
              <span className="min-w-0 truncate font-medium">{badge.text}</span>
              <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-expo) group-hover:translate-x-4" />
            </NextLink>
          )}

          <h1 id={titleId} className="text-hero text-balance text-ink-on-deep">
            <RisingWords text={title} />
            {titleLine2 && (
              <>
                {" "}
                <span className="block text-ink-highlight-on-deep">
                  <RisingWords text={titleLine2} startIndex={line1Words} />
                </span>
              </>
            )}
          </h1>

          <p
            className="fade-rise mx-auto mt-24 max-w-[42rem] text-lead text-pretty text-ink-secondary-on-deep"
            style={delay(350)}
          >
            {description}
          </p>

          <div
            className="fade-rise mt-32 flex flex-col items-center justify-center gap-12 sm:flex-row lg:mt-48"
            style={delay(450)}
          >
            <Button href={primary.href} tone="dark" arrow>
              {primary.label}
            </Button>
            {secondary && (
              <Button href={secondary.href} tone="dark" variant="secondary">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>

        {stats && stats.length > 0 && (
          <div className="fade-rise mx-auto mt-64 w-full max-w-[64rem] lg:mt-96" style={delay(600)}>
            {statsTitle && (
              <h2 className="text-center text-ui font-regular text-ink-secondary-on-deep">{statsTitle}</h2>
            )}
            <ul className="hero-glass mt-16 grid grid-cols-2 overflow-hidden rounded-panel lg:grid-cols-4">
              {stats.map((item) => (
                <li
                  key={item.label}
                  className="grid min-w-0 content-start gap-4 border-ink-secondary-on-deep/20 p-16 text-left max-lg:even:border-l max-lg:nth-[n+3]:border-t lg:p-24 lg:not-first:border-l"
                >
                  <span
                    className={cx(
                      "font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-none font-semibold tracking-[-0.03em] tabular-nums",
                      item.highlight ? "text-ink-highlight-on-deep" : "text-ink-on-deep",
                    )}
                  >
                    <Figure item={item} />
                  </span>
                  <span className="text-ui font-regular text-ink-secondary-on-deep">
                    {item.label}
                    {item.link && (
                      <>
                        {" "}
                        <NextLink
                          href={item.link.href}
                          data-surface="dark"
                          className="rounded-control text-link-on-deep underline decoration-1 underline-offset-[0.15em] hover:decoration-2"
                        >
                          <span className="sr-only">
                            {item.figure} {item.label},{" "}
                          </span>
                          {item.link.label}
                        </NextLink>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

export default ResponsiveHeroBanner;
