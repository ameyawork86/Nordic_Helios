"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { motionReduced } from "./motion";

/*
 * Smooth wheel scrolling with Lenis (Proposed, redesign 17 Dec 2026; owner
 * chose "Lenis only"). It only eases wheel and trackpad input: keyboard,
 * touch, anchor and skip-link jumps stay native, so focus handling and
 * scroll-padding keep working.
 *
 * Off under prefers-reduced-motion and the footer "Reduce motion" toggle.
 * The toggle sets data-motion on <html>; a MutationObserver starts or stops
 * Lenis when it changes. Wheel input inside an open <dialog> (the mobile
 * drawer) or a [data-lenis-prevent] region is left to the browser.
 */
export function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | null = null;

    const start = () => {
      if (lenis || motionReduced()) return;
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.12,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        prevent: (node: HTMLElement) => Boolean(node.closest?.("dialog, [data-lenis-prevent]")),
      });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    const sync = () => (motionReduced() ? stop() : start());

    sync();
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", sync);
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });

    return () => {
      query.removeEventListener("change", sync);
      observer.disconnect();
      stop();
    };
  }, []);

  return null;
}
