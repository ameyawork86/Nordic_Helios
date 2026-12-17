"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionReduced } from "@/components/motion/motion";

/*
 * Stacked service cards (Proposed, redesign 17 Dec 2026; after the
 * 21st.dev "services-stack" component, checked 17 Dec 2026).
 *
 * The cards are server-rendered <li class="stack-card"> children. From lg,
 * each card is sticky (effects.css), so the next card slides over it. This
 * island only writes --stack-p (0 to 1) on each covered card, which scales
 * it down by up to 6% and dims it a little. Below lg, under reduced motion
 * or without script, the cards are a plain list.
 */
export function StackScroller({
  className,
  children,
  label,
}: {
  className?: string;
  children: ReactNode;
  /** Accessible name for the list. */
  label?: string;
}) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const wide = window.matchMedia("(width >= 64rem)");
    let frame = 0;

    const cards = () => Array.from(list.querySelectorAll<HTMLElement>(":scope > .stack-card"));

    const clear = () => cards().forEach((c) => c.style.removeProperty("--stack-p"));

    const update = () => {
      frame = 0;
      if (!wide.matches || motionReduced()) return clear();
      const items = cards();
      items.forEach((card, i) => {
        const next = items[i + 1];
        if (!next) return card.style.removeProperty("--stack-p");
        const top = card.getBoundingClientRect().top;
        const nextTop = next.getBoundingClientRect().top;
        const h = card.offsetHeight || 1;
        const p = Math.min(1, Math.max(0, 1 - (nextTop - top) / h));
        card.style.setProperty("--stack-p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    wide.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wide.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} aria-label={label} className={className}>
      {children}
    </ol>
  );
}
