"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motionReduced } from "@/components/motion/motion";

/*
 * Scroll value for the footer horizon (horizon.tsx): writes --horizon-p
 * (0 to 1) as the horizon enters the viewport. Without script or under
 * reduced motion the value stays unset (1 in CSS) and the scene is still.
 */
export function HorizonParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (motionReduced()) return el.style.removeProperty("--horizon-p");
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the horizon's top meets the viewport bottom, 1 when its
      // bottom is 15% above the viewport bottom.
      const p = (vh - r.top) / (r.height + vh * 0.15);
      el.style.setProperty("--horizon-p", Math.min(1, Math.max(0, p)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="relative -mb-[2px] overflow-hidden">
      {children}
    </div>
  );
}
