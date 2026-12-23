import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { CircleCheck, type LucideIcon } from "lucide-react";
import { cx } from "./cx";

/*
 * Feature rows (Proposed, redesign 21 Dec 2026; after the 21st.dev
 * "feature-24" component, checked 21 Dec 2026). Replaces the stacked,
 * sticky service cards on the home page ("What do you need?").
 *
 * Each row is a rounded band with a photo panel on one side and the text on
 * the other; rows alternate sides. The photo carries a decorative overlay
 * (a role marquee, an option card or an AI prompt), always aria-hidden: what
 * it shows is also in the text column. Below md the photo sits on top.
 *
 * Port notes: Tailwind classes use this project's tokens (spacing, colour
 * and radius scales are token-only). The component's motion/react fades are
 * done by the shared reveal system (data-reveal "left", "right" and "fade",
 * with data-reveal-delay for the stagger), so the footer "Reduce motion"
 * toggle and prefers-reduced-motion still apply. The marquee reuses the
 * site's .marquee from effects.css. Icons are lucide-react at the brand
 * 1.75px stroke.
 */

export type FeatureTone = "frost" | "birch" | "navy";
type Side = "start" | "end";

/** Fades a block in from one side, or up, with an optional stagger. */
export function Rise({
  from = "fade",
  delay = 0,
  className,
  children,
}: {
  from?: "left" | "right" | "fade";
  /** Milliseconds. */
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-reveal=""
      data-reveal-variant={from === "fade" ? undefined : from}
      data-reveal-delay={delay || undefined}
      className={className}
    >
      {children}
    </div>
  );
}

/** One row: photo panel plus content. `media` sets which side the photo is on from md. */
export function FeatureRow({
  id,
  tone,
  media,
  side = "start",
  labelledBy,
  children,
}: {
  id?: string;
  tone: FeatureTone;
  media: ReactNode;
  side?: Side;
  labelledBy?: string;
  children: ReactNode;
}) {
  const dark = tone === "navy";
  return (
    <article
      id={id}
      aria-labelledby={labelledBy}
      data-surface={dark ? "dark" : "light"}
      className={cx(
        "grid scroll-mt-[calc(var(--site-header-height)+var(--space-32))] overflow-hidden rounded-feature p-8 md:grid-cols-2",
        tone === "frost" && "bg-surface-cool text-ink",
        tone === "birch" && "bg-surface-warm text-ink",
        dark && "bg-surface-deep text-ink-on-deep",
      )}
    >
      <Rise
        from={side === "start" ? "left" : "right"}
        className={cx(
          "relative min-h-[18rem] overflow-hidden rounded-panel sm:min-h-[22rem] md:min-h-[32rem]",
          side === "end" && "md:order-last",
        )}
      >
        {media}
      </Rise>
      <div className="flex flex-col justify-center gap-32 p-24 sm:p-32 lg:p-48">{children}</div>
    </article>
  );
}

/** The photo, a navy tint for contrast, and a decorative overlay. */
export function FeatureMedia({
  src,
  priority = false,
  children,
}: {
  src: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes="(width >= 80rem) 38rem, (width >= 48rem) 50vw, 100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="feature-tint absolute inset-0" />
      {children ? (
        <div aria-hidden="true" className="absolute inset-0">
          {children}
        </div>
      ) : null}
    </>
  );
}

export type FeatureTag = { icon: LucideIcon; label: string };

/** A glass chip over the photo. */
export function FeatureChip({ icon: Icon, label }: FeatureTag) {
  return (
    <span className="feature-chip">
      <Icon className="size-16 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      {label}
    </span>
  );
}

/** Rows of chips drifting in alternate directions (decorative). */
export function TagMarquee({ rows, durations = [30, 24, 34] }: { rows: FeatureTag[][]; durations?: number[] }) {
  // Each track repeats its row so it is always wider than the panel.
  const track = (row: FeatureTag[], hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {[...row, ...row].map((tag, i) => (
        <FeatureChip key={i} {...tag} />
      ))}
    </div>
  );
  return (
    <div className="flex h-full flex-col justify-center gap-16 py-48">
      {rows.map((row, r) => (
        <div
          key={r}
          className={cx("marquee", r % 2 === 1 && "marquee--reverse")}
          style={{ "--marquee-duration": `${durations[r % durations.length]}s` } as CSSProperties}
        >
          {track(row, false)}
          {track(row, true)}
        </div>
      ))}
    </div>
  );
}

/** "Title: text" line with a check, as in the source component. */
export function CheckPoint({ title, children, dark = false }: { title: string; children: ReactNode; dark?: boolean }) {
  return (
    <li className="flex items-start gap-12">
      <CircleCheck
        className={cx("mt-[0.2em] size-[1.15em] shrink-0", dark ? "text-ink-on-deep" : "text-ink-brand")}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <p className={cx("text-body", dark ? "text-ink-secondary-on-deep" : "text-ink-secondary")}>
        <span className={cx("font-semibold", dark ? "text-ink-on-deep" : "text-ink")}>{title}: </span>
        {children}
      </p>
    </li>
  );
}
