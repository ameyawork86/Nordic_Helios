"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { motionReduced } from "./motion";

/*
 * Page transition (Proposed, owner request 17 Dec 2026; after the curtain
 * transition on https://cuberto.com/, checked 17 Dec 2026).
 *
 * On a click on an internal link to another page:
 *   1. cover: two layers (aurora, then navy) sweep up from the bottom. Their
 *      leading edge is a curve that flattens as the layer settles.
 *   2. the route changes behind the navy layer (router.push).
 *   3. reveal: when the new page is in, the layers carry on upwards, now
 *      with the curve on their trailing edge, and the new page shows.
 *
 * Plain clicks only: modified clicks, new tabs, downloads, external links,
 * links to the same page (for example #anchors) and reduced motion keep the
 * browser's own behaviour. Back and forward are instant. The overlay is
 * decorative (aria-hidden, inert); Next.js still moves focus and announces
 * the new page. A safety timeout always lifts the curtain.
 */

const COVER_MS = 700;
const REVEAL_MS = 750;
const SAFETY_MS = 4000;
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
/** Height of the curve, as a share of the viewport height. */
const CURVE = "18vh";

type Phase = "idle" | "covering" | "covered" | "revealing";

function internalTarget(e: MouseEvent): { anchor: HTMLAnchorElement; url: URL } | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
    return null;
  }
  const anchor = (e.target as Element | null)?.closest?.("a");
  if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) return null;
  if (anchor.target && anchor.target !== "_self") return null;
  if (anchor.hasAttribute("download") || anchor.closest("[data-no-transition]")) return null;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  // Same page (an anchor, or the same path with another query): no curtain.
  if (url.pathname === window.location.pathname) return null;
  return { anchor, url };
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const phase = useRef<Phase>("idle");
  const pendingPath = useRef<string | null>(null);
  const keepScroll = useRef(false);
  const safety = useRef(0);

  // Reveal once the new route has rendered.
  useEffect(() => {
    if (pendingPath.current === null) return;
    if (pathname !== pendingPath.current) return;
    pendingPath.current = null;
    reveal();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reveal reads refs only
  }, [pathname]);

  function layers() {
    return [backRef.current, frontRef.current].filter(Boolean) as HTMLDivElement[];
  }

  function reveal() {
    window.clearTimeout(safety.current);
    const run = () => {
      if (phase.current === "revealing" || phase.current === "idle") return;
      phase.current = "revealing";
      if (!keepScroll.current) window.scrollTo(0, 0);
      const [back, front] = layers();
      const anims = [front, back].map((el, i) =>
        el.animate(
          [
            { translate: "0 0", borderRadius: "0 0 0 0 / 0 0 0 0" },
            {
              translate: "0 -100%",
              borderRadius: `0 0 50% 50% / 0 0 ${CURVE} ${CURVE}`,
            },
          ],
          { duration: REVEAL_MS, delay: i * 90, easing: EASE, fill: "forwards" },
        ),
      );
      Promise.all(anims.map((a) => a.finished))
        .catch(() => undefined)
        .finally(() => {
          // Drop the cover and reveal animations: the layers go back below.
          layers().forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
          const root = rootRef.current;
          if (root) root.dataset.state = "idle";
          phase.current = "idle";
        });
    };
    // Wait for the cover to finish, then give the new page a frame to paint.
    const wait = () => {
      if (phase.current === "covering") {
        window.setTimeout(wait, 30);
        return;
      }
      requestAnimationFrame(() => requestAnimationFrame(run));
    };
    wait();
  }

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (motionReduced()) return;
      const target = internalTarget(e);
      if (!target) return;
      e.preventDefault();
      // One transition at a time: ignore page links while the curtain moves.
      if (phase.current !== "idle") return;

      // A link in the open mobile drawer: close it so the curtain is on top.
      target.anchor.closest("dialog")?.close();

      const root = rootRef.current;
      const [back, front] = layers();
      if (!root || !back || !front) {
        router.push(target.url.pathname + target.url.search + target.url.hash);
        return;
      }

      phase.current = "covering";
      root.dataset.state = "active";
      pendingPath.current = target.url.pathname;
      keepScroll.current = Boolean(target.url.hash);

      const anims = [back, front].map((el, i) =>
        el.animate(
          [
            {
              translate: "0 100%",
              borderRadius: `50% 50% 0 0 / ${CURVE} ${CURVE} 0 0`,
            },
            { translate: "0 0", borderRadius: "0 0 0 0 / 0 0 0 0" },
          ],
          { duration: COVER_MS, delay: i * 90, easing: EASE, fill: "forwards" },
        ),
      );

      router.push(target.url.pathname + target.url.search + target.url.hash, {
        scroll: !target.url.hash,
      });

      Promise.all(anims.map((a) => a.finished))
        .catch(() => undefined)
        .finally(() => {
          if (phase.current === "covering") phase.current = "covered";
        });

      // Never leave the curtain down.
      safety.current = window.setTimeout(() => {
        pendingPath.current = null;
        reveal();
      }, SAFETY_MS);
    };

    // Capture phase, before Next.js Link handles the click.
    document.addEventListener("click", onClick, true);
    const safetyId = safety;
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(safetyId.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handlers read refs
  }, [router]);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      inert
      data-state="idle"
      className="page-transition pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      <div
        ref={backRef}
        className="absolute inset-x-0 top-0 h-full translate-y-full bg-[var(--color-ref-nordic-aurora)]"
      />
      <div
        ref={frontRef}
        className="absolute inset-x-0 top-0 grid h-full translate-y-full place-items-center bg-surface-deep"
      >
        <span className="page-transition-sun size-48 rounded-full bg-[radial-gradient(circle,var(--color-decor-sun-halo),var(--color-decor-sun-core))]" />
      </div>
    </div>
  );
}
