import type { CSSProperties, ReactNode } from "react";

/*
 * Hero visual (Proposed, 17 Dec 2026; replaces the time-zone bridge at the
 * owner's request). The Helios idea in one picture: your Nordic lead is the
 * sun at the centre, the remote roles you choose circle around it, and the
 * two countries sit on the inner ring. The brand move "the sun as light,
 * not clip art" (inspiration board) drives the glow.
 *
 * Pure CSS, no script. Rings turn slowly (effects.css, .orbit-*), chips stay
 * upright, everything pauses on hover and stops under reduced motion through
 * --motion-play. The role list is a real list; rings and glow are decoration.
 */

export type HeroCard = {
  title: string;
  status: string;
  leadRole: string;
  leadText: string;
  teamRole: string;
  roles: string[];
  /** Short label inside the sun. */
  centre: string;
  places: { fi: string; in: string };
};

/** Places an item on a ring at `angle` degrees, keeping it upright. */
function OnRing({ angle, children }: { angle: number; children: ReactNode }) {
  return (
    <li
      className="pointer-events-none absolute inset-0"
      style={{ rotate: `${angle}deg` } as CSSProperties}
    >
      <span className="pointer-events-auto absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="block" style={{ rotate: `${-angle}deg` } as CSSProperties}>
          <span className="orbit-upright block">{children}</span>
        </span>
      </span>
    </li>
  );
}

export function TeamOrbit({ card }: { card: HeroCard }) {
  const step = 360 / card.roles.length;
  return (
    <div
      className="fade-rise relative min-w-0 lg:self-center"
      style={{ "--delay": "250ms" } as CSSProperties}
    >
      <div className="relative mx-auto flex w-full max-w-[34rem] flex-col sm:block">
        <div className="orbit relative mx-auto aspect-square w-[78%] sm:w-full">
          {/* Light: a soft sun glow behind everything. */}
          <span
            aria-hidden="true"
            className="absolute inset-[14%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-decor-sun-halo)_45%,transparent),color-mix(in_srgb,var(--color-decor-sun-core)_14%,transparent)_45%,transparent_70%)] blur-[8px]"
          />

          {/* Rings */}
          <span
            aria-hidden="true"
            className="absolute inset-[6%] rounded-full border border-dashed border-input/25"
          />
          <span
            aria-hidden="true"
            className="absolute inset-[24%] rounded-full border border-input/20"
          />

          {/* Outer ring: the roles you choose */}
          <ul
            aria-label={card.teamRole}
            className="orbit-track absolute inset-[6%]"
            style={{ "--orbit-dur": "90s" } as CSSProperties}
          >
            {card.roles.map((role, i) => (
              <OnRing key={role} angle={i * step + 18}>
                <span className="orbit-chip inline-flex items-center gap-8 rounded-pill border border-input/20 bg-surface py-8 pr-16 pl-12 text-ui font-medium whitespace-nowrap text-ink shadow-lift">
                  <span
                    aria-hidden="true"
                    className="size-8 rounded-full bg-[var(--color-ref-nordic-aurora)]"
                  />
                  {role}
                </span>
              </OnRing>
            ))}
          </ul>

          {/* Inner ring: the two countries, turning the other way */}
          <ul
            className="orbit-track orbit-track-rev absolute inset-[24%]"
            style={{ "--orbit-dur": "60s" } as CSSProperties}
          >
            {[card.places.fi, card.places.in].map((place, i) => (
              <OnRing key={place} angle={i * 180 - 90}>
                <span className="inline-flex items-center gap-8 rounded-pill bg-surface-deep px-12 py-4 text-ui whitespace-nowrap text-ink-on-deep shadow-lift">
                  <span
                    aria-hidden="true"
                    className={`size-8 rounded-full ${i === 0 ? "bg-[var(--color-ref-nordic-aurora)]" : "bg-[var(--color-decor-sun-halo)]"}`}
                  />
                  {place}
                </span>
              </OnRing>
            ))}
          </ul>

          {/* The sun: your Nordic lead */}
          <div className="absolute inset-[37%] grid place-items-center rounded-full bg-surface-deep text-center text-ink-on-deep shadow-float">
            <span
              aria-hidden="true"
              className="orbit-sun absolute -inset-[10%] -z-10 rounded-full bg-[radial-gradient(circle,var(--color-decor-sun-halo),var(--color-decor-sun-core)_60%,transparent_72%)] opacity-70"
            />
            <span className="grid justify-items-center gap-4 px-8">
              <span
                aria-hidden="true"
                className="size-24 rounded-full bg-[radial-gradient(circle,var(--color-decor-sun-halo),var(--color-decor-sun-core))]"
              />
              <span className="text-ui leading-[1.2]">{card.centre}</span>
            </span>
          </div>
        </div>

        {/* Floating cards: in the flow on phones, floating from sm. */}
        <div
          data-surface="light"
          className="float-y z-10 order-first mx-auto mb-16 flex w-fit items-center gap-8 rounded-pill border border-input/15 bg-surface px-16 py-8 text-ui shadow-float sm:absolute sm:top-[2%] sm:right-[-2%] sm:order-none sm:mx-0 sm:mb-0"
        >
          <span
            aria-hidden="true"
            className="pulse-dot size-8 rounded-full bg-[var(--color-ref-nordic-aurora)] text-[var(--color-ref-nordic-aurora)]"
          />
          <span className="text-ink-brand">{card.title}</span>
          <span aria-hidden="true" className="text-ink-meta">
            ·
          </span>
          <span className="font-regular text-ink-meta">{card.status}</span>
        </div>

        <div
          data-surface="light"
          className="z-10 mx-auto mt-16 w-full max-w-[20rem] rounded-panel border border-input/15 bg-surface p-16 shadow-float sm:absolute sm:bottom-[2%] sm:left-[-4%] sm:mx-0 sm:mt-0 sm:w-[min(17rem,80%)]"
        >
          <p className="text-ui text-ink">{card.leadRole}</p>
          <p className="mt-4 text-ui font-regular text-ink-secondary">{card.leadText}</p>
        </div>
      </div>
    </div>
  );
}
