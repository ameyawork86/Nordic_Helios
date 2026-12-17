"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motionReduced } from "@/components/motion/motion";
import { cx } from "@/components/ui/cx";

/*
 * Process stepper (Proposed, redesign 17 Dec 2026; after the 21st.dev
 * "process-stepper-line-art" component, checked 17 Dec 2026).
 *
 * Left: the section heading and a rail. The rail fills as the steps
 * scroll past, and the dot of the step in the middle of the viewport
 * lights up. Each dot is a button that scrolls to its step.
 * Right: the steps. A step's line-art icon draws itself the first time
 * the step becomes active (stroke-dashoffset, effects.css .draw-path).
 * Hovering a step with a mouse also makes it active, lifts the card and
 * turns the icon slightly.
 *
 * The steps are a real sequence (PRD hybrid model), so they are numbered.
 * Without script every step is fully drawn; under reduced motion the draw
 * and the rail are instant.
 */

type Step = { title: string; text: string };

/* Line art, 48px grid, 1.75px stroke. pathLength=1 makes the dash maths
   independent of each path's real length. */
const icons: ReactNode[] = [
  // Nordic lead: a compass.
  <>
    <circle className="draw-path" pathLength={1} cx="24" cy="24" r="17" />
    <path className="draw-path" pathLength={1} d="M30.5 17.5 26.5 26.5 17.5 30.5 21.5 21.5Z" />
    <path className="draw-path" pathLength={1} d="M24 4v4M24 40v4M4 24h4M40 24h4" />
  </>,
  // Remote team: three linked people.
  <>
    <circle className="draw-path" pathLength={1} cx="24" cy="14" r="5" />
    <circle className="draw-path" pathLength={1} cx="11" cy="31" r="5" />
    <circle className="draw-path" pathLength={1} cx="37" cy="31" r="5" />
    <path className="draw-path" pathLength={1} d="M20.5 18 14 27M27.5 18 34 27M16 31h16" />
  </>,
  // A start: a sun rising over the horizon.
  <>
    <path className="draw-path" pathLength={1} d="M4 34h40M10 40h28" />
    <path className="draw-path" pathLength={1} d="M14 34a10 10 0 0 1 20 0" />
    <path className="draw-path" pathLength={1} d="M24 12v5M11 18l3.5 3.5M37 18l-3.5 3.5M6 27h4M38 27h4" />
  </>,
];

export function ProcessStepper({
  heading,
  steps,
  railLabel,
  stepLabel,
}: {
  /** H2 and intro, rendered on the server. */
  heading: ReactNode;
  steps: Step[];
  /** Accessible name for the rail, for example "Steps". */
  railLabel: string;
  /** "Step" in the page language, for the dot buttons. */
  stepLabel: string;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(0);
  const [progress, setProgress] = useState(0);
  const [scripted, setScripted] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    // Hidden-until-drawn only once script runs, so no-script shows all.
    const frameId = requestAnimationFrame(() => setScripted(true));
    const items = Array.from(list.children) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = items.indexOf(entry.target as HTMLElement);
          setActive(i);
          setSeen((s) => Math.max(s, i + 1));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => observer.observe(el));

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = list.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      setProgress(Math.min(1, Math.max(0, (mid - r.top) / (r.height || 1))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(frameId);
    };
  }, []);

  function goTo(i: number) {
    const el = listRef.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "center", behavior: motionReduced() ? "auto" : "smooth" });
  }

  return (
    <div className="grid gap-48 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-96">
      <div className="lg:sticky lg:top-[calc(var(--site-header-height)+var(--space-48))] lg:self-start">
        {heading}
        <nav aria-label={railLabel} className="mt-48 hidden lg:block">
          <ol className="relative grid gap-24">
            <span
              aria-hidden="true"
              className="absolute top-8 bottom-8 left-[7px] w-[2px] rounded-pill bg-input/25"
            />
            <span
              aria-hidden="true"
              className="absolute top-8 left-[7px] w-[2px] origin-top rounded-pill bg-action-primary transition-[scale] duration-(--motion-duration-fast)"
              style={{ height: "calc(100% - var(--space-16))", scale: `1 ${progress}` }}
            />
            {steps.map((step, i) => (
              <li key={step.title}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? "step" : undefined}
                  className="group flex min-h-control w-full items-center gap-16 rounded-control text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "relative z-[1] grid size-16 shrink-0 place-items-center rounded-full border-2 bg-surface-page transition-[border-color,scale] duration-(--motion-duration-base) ease-(--motion-ease-expo)",
                      i <= active && seen > 0
                        ? "scale-125 border-action-primary"
                        : "border-input/50",
                    )}
                  >
                    <span
                      className={cx(
                        "size-[6px] rounded-full transition-colors duration-(--motion-duration-base)",
                        i <= active && seen > 0 ? "bg-action-primary" : "bg-transparent",
                      )}
                    />
                  </span>
                  <span
                    className={cx(
                      "text-ui transition-colors duration-(--motion-duration-base)",
                      i === active ? "text-ink-brand" : "font-regular text-ink-meta group-hover:text-ink",
                    )}
                  >
                    <span className="sr-only">
                      {stepLabel} {i + 1}:{" "}
                    </span>
                    {step.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <ol ref={listRef} className="grid gap-24">
        {steps.map((step, i) => (
          <li
            key={step.title}
            data-active={!scripted || i === active ? "" : undefined}
            data-done={!scripted || i < seen ? "" : undefined}
            onPointerEnter={(e) => {
              // Mouse hover selects the step, like scrolling to it does.
              if (e.pointerType !== "mouse") return;
              setActive(i);
              setSeen((s) => Math.max(s, i + 1));
            }}
            className={cx(
              "group/step grid gap-24 rounded-feature border p-32 transition-[background-color,border-color,box-shadow,translate] duration-(--motion-duration-slow) ease-(--motion-ease-expo) hover:-translate-y-4 hover:border-input/40 hover:bg-surface hover:shadow-float sm:grid-cols-[auto_minmax(0,1fr)] lg:p-48",
              i === active
                ? "border-input/20 bg-surface shadow-lift"
                : "border-input/25 bg-transparent",
            )}
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="size-64 text-ink-brand transition-[scale,rotate] duration-(--motion-duration-slow) ease-(--motion-ease-expo) group-hover/step:scale-110 group-hover/step:-rotate-6"
              style={{ strokeWidth: "var(--icon-stroke)" }}
            >
              {icons[i % icons.length]}
            </svg>
            <div>
              <p
                className="font-display text-h3 text-ink-meta tabular-nums transition-colors duration-(--motion-duration-base) group-hover/step:text-action-primary"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-8 text-h3 text-ink-brand">
                <span className="sr-only">
                  {stepLabel} {i + 1}:{" "}
                </span>
                {step.title}
              </h3>
              <p className="mt-12 text-body text-ink-secondary">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
