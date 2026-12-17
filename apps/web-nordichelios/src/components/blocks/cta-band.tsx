import type { ReactNode } from "react";
import { Button, Container, Section, type Ground } from "@/components/ui";

/*
 * CTA band (PRD 6.3.2, 6.7.2, 6.7.3). On Spruce by default: the page's one
 * Spruce band. The red button keeps its Paper border on dark grounds (P5).
 */
export function CtaBand({
  title,
  text,
  action,
  ground = "spruce",
  id,
}: {
  title: ReactNode;
  text?: ReactNode;
  action: { label: string; href: string };
  ground?: Ground;
  id?: string;
}) {
  const dark = ground === "spruce" || ground === "navy";
  return (
    <Section
      ground={ground}
      aria-labelledby={id}
      spacing="none"
      className="relative isolate overflow-hidden py-96"
    >
      {dark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-[40%] right-[-10%] -z-10 h-[140%] w-[60%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--color-decor-aurora)_30%,transparent),transparent)]"
        />
      )}
      <Container className="flex flex-col gap-32 md:flex-row md:items-end md:justify-between">
        <div data-reveal="" className="max-w-[40rem]">
          <h2 id={id} className={dark ? "text-section text-ink-on-deep" : "text-section text-ink-brand"}>
            {title}
          </h2>
          {text && (
            <p className={dark ? "mt-16 text-lead text-ink-secondary-on-deep" : "mt-16 text-lead text-ink-secondary"}>
              {text}
            </p>
          )}
        </div>
        <Button href={action.href} tone={dark ? "dark" : "light"} arrow className="shrink-0">
          {action.label}
        </Button>
      </Container>
    </Section>
  );
}
