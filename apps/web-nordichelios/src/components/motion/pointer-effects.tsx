"use client";

import { useEffect } from "react";

/*
 * Pointer effect for buttons (Proposed, redesign; after https://cuberto.com/,
 * checked 17 Dec 2026). One delegated listener for the whole page:
 * on pointer enter, every .btn-fx gets --fx/--fy, the point where the
 * pointer came in, so the hover fill grows from there. It only changes
 * where a colour change starts, so it runs under reduced motion too.
 *
 * The magnetic pull (buttons drifting towards the pointer) was removed at
 * the owner's request, 17 Dec 2026: buttons stay still on hover.
 */
export function PointerEffects() {
  useEffect(() => {
    const onOver = (e: PointerEvent) => {
      const btn = (e.target as Element | null)?.closest?.<HTMLElement>(".btn-fx");
      if (!btn || btn.contains(e.relatedTarget as Node | null)) return;
      const r = btn.getBoundingClientRect();
      btn.style.setProperty("--fx", `${((e.clientX - r.left) / r.width) * 100}%`);
      btn.style.setProperty("--fy", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    return () => document.removeEventListener("pointerover", onOver);
  }, []);

  return null;
}
