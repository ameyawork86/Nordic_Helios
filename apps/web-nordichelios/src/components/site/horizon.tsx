import type { CSSProperties } from "react";
import { HorizonParallax } from "./horizon-parallax";

/*
 * Footer horizon (Proposed, redesign 17 Dec 2026; after the 21st.dev
 * "meadow-rise-footer" component, checked 17 Dec 2026, re-drawn as a
 * Nordic landscape: a low sun, fells and two bands of spruce forest).
 *
 * Vector geometry only, generated from fixed functions so the server and
 * the client draw the same shapes. The front ridge is Navy, so it runs
 * into the Navy footer below without a seam.
 *
 * Scroll: HorizonParallax (client) writes --horizon-p (0 to 1) as the horizon enters
 * the viewport; each layer rises by its own depth (.horizon-layer in
 * effects.css), far layers more than near ones. Without script or under
 * reduced motion --horizon-p stays 1 and the scene is still.
 */

const W = 1440;
const H = 360;

type Wave = (x: number) => number;

function ridge(fn: Wave): string {
  let d = `M0 ${fn(0).toFixed(1)}`;
  for (let x = 20; x <= W; x += 20) d += ` L${x} ${fn(x).toFixed(1)}`;
  return `${d} L${W} ${H} L0 ${H}Z`;
}

/* Deterministic pseudo-random, so tree sizes vary but never change. */
function rand(i: number): number {
  const s = Math.sin(i * 12.9898) * 43758.5453;
  return s - Math.floor(s);
}

function trees(fn: Wave, step: number, size: number, seed: number): string {
  let d = "";
  for (let i = 0, x = 6; x < W; i++, x += step * (0.6 + rand(seed + i) * 0.9)) {
    const h = size * (0.6 + rand(seed + i * 3) * 0.8);
    const w = h * 0.34;
    const y = fn(x) + 3;
    // A spruce: three stacked tiers.
    d += `M${x.toFixed(1)} ${(y - h).toFixed(1)}`;
    d += `L${(x + w * 0.55).toFixed(1)} ${(y - h * 0.62).toFixed(1)}L${(x + w * 0.3).toFixed(1)} ${(y - h * 0.62).toFixed(1)}`;
    d += `L${(x + w * 0.8).toFixed(1)} ${(y - h * 0.3).toFixed(1)}L${(x + w * 0.45).toFixed(1)} ${(y - h * 0.3).toFixed(1)}`;
    d += `L${(x + w).toFixed(1)} ${y.toFixed(1)}L${(x - w).toFixed(1)} ${y.toFixed(1)}`;
    d += `L${(x - w * 0.45).toFixed(1)} ${(y - h * 0.3).toFixed(1)}L${(x - w * 0.8).toFixed(1)} ${(y - h * 0.3).toFixed(1)}`;
    d += `L${(x - w * 0.3).toFixed(1)} ${(y - h * 0.62).toFixed(1)}L${(x - w * 0.55).toFixed(1)} ${(y - h * 0.62).toFixed(1)}Z`;
  }
  return d;
}

const fell: Wave = (x) => 196 - 46 * Math.sin(x / 260 + 0.6) - 18 * Math.sin(x / 97);
const far: Wave = (x) => 244 - 14 * Math.sin(x / 190 + 1.2) - 6 * Math.sin(x / 61);
const near: Wave = (x) => 286 - 12 * Math.sin(x / 170 + 2.4) - 5 * Math.sin(x / 53);
const front: Wave = (x) => 330 - 8 * Math.sin(x / 230 + 0.3);

const paths = {
  fell: ridge(fell),
  far: ridge(far),
  farTrees: trees(far, 22, 30, 11),
  near: ridge(near),
  nearTrees: trees(near, 28, 48, 47),
  front: ridge(front),
};

export function Horizon() {
  const layer = (depth: number) => ({ className: "horizon-layer", style: { "--depth": depth } as CSSProperties });

  return (
    <HorizonParallax>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        className="block h-[calc(clamp(10rem,22vw,22.5rem)+3px)] w-full"
        focusable="false"
      >
        <defs>
          <radialGradient id="horizon-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--color-decor-sun-halo)" />
            <stop offset=".55" stopColor="color-mix(in srgb, var(--color-decor-sun-halo) 55%, var(--color-decor-sun-core))" />
            <stop offset="1" stopColor="var(--color-decor-sun-core)" />
          </radialGradient>
          <radialGradient id="horizon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--color-decor-sun-halo)" stopOpacity=".15" />
            <stop offset="1" stopColor="var(--color-decor-sun-halo)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g {...layer(46)}>
          <circle cx="1060" cy="190" r="190" fill="url(#horizon-glow)" />
          <circle cx="1060" cy="190" r="64" fill="url(#horizon-sun)" />
        </g>
        <g {...layer(28)}>
          <path d={paths.fell} fill="color-mix(in srgb, var(--color-ref-teal-700) 22%, var(--color-ref-nordic-frost))" />
        </g>
        <g {...layer(16)} fill="color-mix(in srgb, var(--color-ref-navy-900) 42%, var(--color-ref-nordic-frost))">
          <path d={paths.far} />
          <path d={paths.farTrees} />
        </g>
        <g {...layer(8)} fill="var(--color-ref-nordic-spruce)">
          <path d={paths.near} />
          <path d={paths.nearTrees} />
        </g>
        <g {...layer(0)}>
          <path d={paths.front} fill="var(--color-bg-deep)" />
        </g>
      </svg>
    </HorizonParallax>
  );
}
