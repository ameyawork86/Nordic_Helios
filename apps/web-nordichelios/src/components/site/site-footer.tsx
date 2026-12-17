import type { ReactNode } from "react";
import { Button, Container, TextLink } from "@/components/ui";
import { english, frameCopy } from "@/lib/copy";
import type { Locale } from "@/lib/i18n";
import { anchors, pages } from "@/lib/routes";
import { Horizon } from "./horizon";
import { Logo } from "./logo";

/*
 * Site footer (PRD 6.5; redesign 17 Dec 2026, Proposed; owner choice
 * "Horizon footer + map").
 *
 * 1. CTA band on Paper: a slow text marquee (decorative, aria-hidden; after
 *    the 21st.dev "cta-with-text-marquee" component), then the real H2,
 *    text and two actions. This is the home page's former closing CTA,
 *    now on every page.
 * 2. The horizon (horizon.tsx): sun, fells and spruce forest rising into
 *    the Navy footer.
 * 3. Navy: link columns. The "Our partners" map now lives on the contact
 *    page only, and the copyright and "Reduce motion" bar was removed
 *    (owner requests, 17 Dec 2026).
 */

const link = "inline-flex min-h-32 items-center py-4";

function ColumnHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-12 font-sans text-ui font-medium tracking-normal text-ink-secondary-on-deep">
      {children}
    </h2>
  );
}

/** The sun mark as a marquee separator. */
function SunMark() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.35em] inline-block size-[0.42em] shrink-0 rounded-full bg-[radial-gradient(circle,var(--color-decor-sun-halo),var(--color-decor-sun-core))]"
    />
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  const cta = copy.footerCta;
  // Strings outside the PRD 8.5 tables stay English on Finnish pages.
  const en = locale === "fi" ? "en" : undefined;
  const track = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          {cta.marquee}
          <SunMark />
        </span>
      ))}
    </div>
  );

  return (
    <footer>
      <section
        data-ground="paper"
        aria-labelledby="footer-cta-title"
        className="relative overflow-hidden bg-surface-page pt-48 text-ink lg:pt-64"
      >
        <div
          aria-hidden="true"
          className="marquee font-display text-[clamp(3rem,1.5rem+7vw,8.5rem)] leading-[1.1] font-semibold tracking-[-0.035em] text-ink-brand [--marquee-duration:48s]"
        >
          {track(false)}
          {track(true)}
        </div>

        <Container className="mt-48 grid gap-24 lg:mt-64 lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end lg:gap-64">
          <div data-reveal="" className="max-w-[40rem]">
            <h2 id="footer-cta-title" className="text-h2 text-ink-brand md:text-[2.5rem] md:leading-[1.08]">
              {cta.title}
            </h2>
            <p className="mt-16 text-lead text-ink-secondary">{cta.text}</p>
          </div>
          <div className="flex flex-wrap gap-12">
            <Button href={pages.contact[locale]} arrow>
              {cta.button}
            </Button>
            <Button href={anchors.buildTeam[locale]} variant="secondary">
              {copy.cta}
            </Button>
          </div>
        </Container>

        <div className="mt-64 lg:mt-96">
          <Horizon />
        </div>
      </section>

      <div data-ground="navy" className="bg-surface-deep text-ink-on-deep">
        <section aria-label={english.footerNavLabel}>
          <Container className="grid grid-cols-2 gap-x-24 gap-y-32 py-48 sm:grid-cols-[1.4fr_1.4fr_1fr] lg:gap-x-48">
            <div className="col-span-2 grid content-start gap-16 sm:col-span-1">
              <Logo locale={locale} tone="dark" className="justify-self-start" />
              <p lang={en} className="max-w-[20rem] text-body text-ink-secondary-on-deep">
                {english.brandSentence}
              </p>
            </div>

            <nav aria-label={english.explore} lang={en}>
              <ColumnHeading>{english.explore}</ColumnHeading>
              <ul
                lang={locale}
                className="lg:grid lg:grid-flow-col lg:grid-cols-2 lg:grid-rows-3 lg:gap-x-24"
              >
                {copy.nav.map((item) => (
                  <li key={item.href}>
                    <TextLink href={item.href} tone="dark" className={link}>
                      {item.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={english.legal} lang={en}>
              <ColumnHeading>{english.legal}</ColumnHeading>
              <ul>
                {english.legalLinks.map((item) => (
                  <li key={item.page}>
                    <TextLink href={pages[item.page][locale]} tone="dark" className={link}>
                      {item.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>
      </div>
    </footer>
  );
}
