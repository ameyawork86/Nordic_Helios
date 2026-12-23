"use client";

import Image from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FocusEvent, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/ui/icons";
import { english, frameCopy, languageCopy, type Intent, type NavItem } from "@/lib/copy";
import { postHref, posts } from "@/lib/content/insights";
import { homeStoryIds, stories } from "@/lib/content/references";
import { uiLabels, type Locale } from "@/lib/i18n";
import { anchors, isCurrent, pages } from "@/lib/routes";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";

/*
 * Site header (PRD 6.1; redesign 17 Dec 2026, Proposed).
 *
 * - Bar: transparent at the top of the page; after 24px of scroll it turns
 *   into a floating frosted pill that narrows on wide screens (after
 *   https://mind.io/, checked 17 Dec 2026). It is always visible: it never
 *   hides on scroll down. data-scrolled on <header> drives the CSS
 *   (.header-bar in effects.css); the transition is a motion token.
 * - Desktop menu: Services and Insights are disclosure buttons that open
 *   a mega panel under the bar (after https://www.zuehlke.com/en, checked
 *   17 Dec 2026): intro, links with a line of text, and a featured card.
 *   Click or Enter toggles; a mouse also opens it on hover with a short
 *   delay. Escape closes and returns focus to the button. Focus or a click
 *   outside closes it. References and Contact are plain links.
 * - Home (22 Dec 2026): over the dark hero banner the bar is light on
 *   dark (data-over="dark", white logo) until the first scroll.
 * - Language and "Build your team" disclosures and the mobile drawer keep
 *   their step 5 behaviour.
 */

/** Team-builder intent request, picked up by the team-builder. */
export const INTENT_EVENT = "nh:intent";

type Disclosure = "language" | "team" | "services" | "insights";

const navLink =
  "inline-flex min-h-control items-center rounded-pill font-semibold text-ink transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-cool";
const disclosureSurface =
  "absolute top-full right-0 z-10 mt-8 rounded-panel border border-input/20 bg-surface p-8 text-ink shadow-float transition-[opacity,translate] duration-(--motion-duration-base) ease-(--motion-ease-expo) motion-reduce:translate-y-0";
const disclosureClosed = "invisible -translate-y-4 opacity-0";
const disclosureIcon =
  "size-16 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-expo) motion-safe:group-aria-expanded:rotate-180";

function chipHref(locale: Locale, intent: Intent): string {
  return `${pages.home[locale]}?intent=${intent}${anchors.buildTeam[locale].replace(/^.*#/, "#")}`;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className="size-24 shrink-0"
      style={{ strokeWidth: "var(--icon-stroke)" }}
    >
      {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
    </svg>
  );
}

function HelpChips({
  locale,
  onPick,
  firstRef,
  className = "flex flex-wrap gap-8",
}: {
  locale: Locale;
  onPick: () => void;
  firstRef?: React.Ref<HTMLAnchorElement>;
  className?: string;
}) {
  const copy = frameCopy[locale];
  return (
    <ul className={className}>
      {copy.helpChips.map((chip, i) => (
        <li key={chip.label} className="max-w-full">
          <NextLink
            ref={i === 0 ? firstRef : undefined}
            href={chip.intent ? chipHref(locale, chip.intent) : (chip.href ?? "/")}
            onClick={() => {
              if (chip.intent) {
                window.dispatchEvent(new CustomEvent(INTENT_EVENT, { detail: chip.intent }));
              }
              onPick();
            }}
            className="inline-flex min-h-control w-full items-center rounded-control px-12 py-8 text-ui text-ink-brand transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-cool"
          >
            <span className="min-w-0 wrap-anywhere">{chip.label}</span>
          </NextLink>
        </li>
      ))}
    </ul>
  );
}

/** One mega panel link with a line of text. The arrow slides in on hover. */
function MegaLink({
  href,
  label,
  text,
  index,
  onPick,
}: {
  href: string;
  label: string;
  text: string;
  index: number;
  onPick: () => void;
}) {
  return (
    <li className="mega-item" style={{ "--i": index } as React.CSSProperties}>
      <NextLink
        href={href}
        onClick={onPick}
        className="group/link grid gap-4 rounded-panel p-16 transition-colors duration-(--motion-duration-fast) ease-(--motion-ease-out) hover:bg-surface-cool"
      >
        <span className="flex items-center gap-8 text-button text-ink-brand">
          {label}
          <ArrowRightIcon className="size-16 shrink-0 -translate-x-4 opacity-0 transition-[opacity,translate] duration-(--motion-duration-base) ease-(--motion-ease-expo) group-hover/link:translate-x-0 group-hover/link:opacity-100" />
        </span>
        <span className="text-ui font-regular text-ink-secondary">{text}</span>
      </NextLink>
    </li>
  );
}

function MegaPanel({
  id,
  open,
  labelledBy,
  children,
}: {
  id: string;
  open: boolean;
  labelledBy: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      role="region"
      aria-labelledby={labelledBy}
      inert={!open}
      data-open={open ? "" : undefined}
      data-surface="light"
      className="mega-panel absolute inset-x-0 top-full z-10 pt-8"
    >
      <div className="rounded-feature border border-input/20 bg-surface p-16 text-ink shadow-float lg:p-24">
        {children}
      </div>
    </div>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const copy = frameCopy[locale];
  const menu = copy.megaMenu;
  const pathname = usePathname() ?? "/";
  const drawerId = useId();
  const panelId = useId();
  const panelTitleId = useId();
  const languageId = useId();
  const servicesId = useId();
  const insightsId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const firstChipRef = useRef<HTMLAnchorElement>(null);
  const languageRef = useRef<HTMLButtonElement>(null);
  const teamRef = useRef<HTMLButtonElement>(null);
  const servicesRef = useRef<HTMLButtonElement>(null);
  const insightsRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [disclosure, setDisclosure] = useState<Disclosure | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const languageOpen = disclosure === "language";
  const teamOpen = disclosure === "team";
  const megaOpen = disclosure === "services" || disclosure === "insights";
  /* Home opens on the dark hero banner: until the first scroll (or while a
     mega panel gives the bar its light ground) the bar is light-on-dark. */
  const overDark = isCurrent(pathname, pages.home[locale]) && !scrolled && !megaOpen;

  /* Scroll state for the floating pill. */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  useEffect(() => {
    if (!disclosure) return;
    const trigger = {
      language: languageRef,
      team: teamRef,
      services: servicesRef,
      insights: insightsRef,
    }[disclosure].current;
    if (disclosure === "team") firstChipRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        trigger?.focus({ preventScroll: true });
        setDisclosure(null);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!trigger?.parentElement?.contains(e.target as Node)) setDisclosure(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [disclosure]);

  const [panelPath, setPanelPath] = useState(pathname);
  if (panelPath !== pathname) {
    setPanelPath(pathname);
    setDisclosure(null);
  }

  function closeOnBlur(e: FocusEvent<HTMLElement>) {
    if (!e.currentTarget.contains(e.relatedTarget)) setDisclosure(null);
  }

  function toggle(which: Disclosure) {
    window.clearTimeout(hoverTimer.current);
    setDisclosure((d) => (d === which ? null : which));
  }

  /* Mouse hover opens a mega panel after a short settle; leaving the item
     (button and panel) closes it after a grace period. */
  function hoverOpen(which: "services" | "insights", e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(
      () => setDisclosure((d) => (d === "language" || d === "team" ? d : which)),
      disclosure && disclosure !== which ? 0 : 90,
    );
  }
  function hoverClose(which: "services" | "insights", e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(
      () => setDisclosure((d) => (d === which ? null : d)),
      220,
    );
  }

  function openDrawer() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
    firstLinkRef.current?.focus();
  }

  function closeDrawer() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const query = window.matchMedia("(width >= 80rem)");
    const onChange = () => {
      if (query.matches) dialogRef.current?.close();
      else setDisclosure(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const current = (href: string) =>
    isCurrent(pathname, href)
      ? ("page" as const)
      : href === pages.insights[locale] && pathname.startsWith(href)
        ? ("location" as const)
        : undefined;

  const featured = stories.find((s) => s.id === homeStoryIds[0])!;
  const latest = posts.slice(0, 2);
  const close = () => setDisclosure(null);

  function megaTrigger(which: "services" | "insights", label: string, panel: string) {
    const open = disclosure === which;
    const active = which === "insights" && pathname.startsWith(pages.insights[locale]);
    return (
      <button
        ref={which === "services" ? servicesRef : insightsRef}
        id={`${panel}-trigger`}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => toggle(which)}
        className={cx(
          navLink,
          "group cursor-pointer gap-4 px-12 text-ui whitespace-nowrap aria-expanded:bg-surface-cool",
          active && "text-ink-brand",
        )}
      >
        {label}
        <ChevronDownIcon className={disclosureIcon} />
      </button>
    );
  }

  function drawerNav(items: NavItem[]) {
    return (
      <ul className="grid gap-4">
        {items.map((item, i) => (
          <li key={item.href}>
            <NextLink
              ref={i === 0 ? firstLinkRef : undefined}
              href={item.href}
              aria-current={current(item.href)}
              onClick={closeDrawer}
              className={cx(
                "flex min-h-control w-full items-center justify-between gap-16 rounded-control px-12 py-8 font-display text-h3 text-ink-brand transition-colors duration-(--motion-duration-fast) hover:bg-surface-cool",
                current(item.href) && "bg-surface-cool",
              )}
            >
              {item.label}
              <ArrowRightIcon className="size-16 shrink-0 text-ink-meta" />
            </NextLink>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <header
      data-ground={overDark ? "navy" : "paper"}
      data-over={overDark ? "dark" : undefined}
      data-scrolled={scrolled ? "" : undefined}
      className="header-root sticky top-0 z-20 px-[calc(var(--layout-gutter)/2)]"
    >
      <div className="flex h-(--site-header-height) items-center">
        <div
          data-mega-open={megaOpen ? "" : undefined}
          className="header-bar relative flex h-[calc(var(--site-header-height)-var(--space-12))] w-full items-center justify-between gap-8 rounded-pill pr-8 pl-16 xl:grid xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-12 xl:pr-8 xl:pl-24"
        >
          <Logo locale={locale} tone={overDark ? "dark" : "light"} />

          <nav aria-label={copy.navLabel} className="hidden justify-self-center xl:block">
            <ul className="flex items-center gap-4">
              <li
                onBlur={closeOnBlur}
                onPointerEnter={(e) => hoverOpen("services", e)}
                onPointerLeave={(e) => hoverClose("services", e)}
              >
                {megaTrigger("services", menu.services, servicesId)}
                <MegaPanel
                  id={servicesId}
                  open={disclosure === "services"}
                  labelledBy={`${servicesId}-trigger`}
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)_minmax(0,1fr)] gap-24">
                    <div className="mega-item grid content-between gap-24 rounded-panel bg-surface-cool p-24">
                      <div>
                        <p className="font-display text-h3 text-ink-brand">
                          {menu.servicesIntro.title}
                        </p>
                        <p className="mt-12 text-ui font-regular text-ink-secondary">
                          {menu.servicesIntro.text}
                        </p>
                      </div>
                      <Button href={anchors.buildTeam[locale]} arrow onClick={close} className="justify-self-start">
                        {copy.cta}
                      </Button>
                    </div>
                    <ul className="grid content-start gap-4">
                      {menu.serviceLinks.map((link, i) => (
                        <MegaLink key={link.href} {...link} index={i + 1} onPick={close} />
                      ))}
                      <li className="mega-item" style={{ "--i": 4 } as React.CSSProperties}>
                        <NextLink
                          href={menu.aiItem.href}
                          onClick={close}
                          className="grid gap-4 rounded-panel p-16 transition-colors hover:bg-surface-subtle"
                        >
                          <span className="flex flex-wrap items-center gap-8 text-button text-ink">
                            {menu.aiItem.label}
                            <span className="rounded-pill border border-input/50 px-8 py-4 text-ui font-medium text-ink-meta">
                              {menu.aiItem.tag}
                            </span>
                          </span>
                          <span className="text-ui font-regular text-ink-secondary">
                            {menu.aiItem.text}
                          </span>
                        </NextLink>
                      </li>
                    </ul>
                    <div className="mega-item" style={{ "--i": 5 } as React.CSSProperties}>
                      <p className="mb-12 text-ui text-ink-meta">{menu.featured}</p>
                      <NextLink
                        href={pages.references[locale]}
                        onClick={close}
                        className="group grid gap-12 rounded-panel"
                      >
                        <span className="media-zoom relative block aspect-[16/10] overflow-hidden rounded-panel bg-surface-cool">
                          <Image
                            src={featured.image}
                            alt=""
                            fill
                            sizes="20rem"
                            className="object-cover"
                          />
                        </span>
                        <span className="text-ui font-regular text-ink-meta">
                          {featured.industry[locale]}
                        </span>
                        <span className="text-button text-ink-brand group-hover:underline">
                          {featured.title[locale]}
                        </span>
                        <span className="inline-flex items-center gap-8 text-ui text-link underline decoration-1 underline-offset-[0.15em]">
                          {menu.featuredLink}
                          <ArrowRightIcon className="size-16" />
                        </span>
                      </NextLink>
                    </div>
                  </div>
                </MegaPanel>
              </li>

              <li>
                <NextLink
                  href={pages.references[locale]}
                  aria-current={current(pages.references[locale])}
                  className={cx(
                    navLink,
                    "px-12 text-ui whitespace-nowrap",
                    current(pages.references[locale]) && "bg-surface-cool text-ink-brand",
                  )}
                >
                  {copy.nav[4].label}
                </NextLink>
              </li>

              <li
                onBlur={closeOnBlur}
                onPointerEnter={(e) => hoverOpen("insights", e)}
                onPointerLeave={(e) => hoverClose("insights", e)}
              >
                {megaTrigger("insights", menu.insights, insightsId)}
                <MegaPanel
                  id={insightsId}
                  open={disclosure === "insights"}
                  labelledBy={`${insightsId}-trigger`}
                >
                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-24">
                    <div className="mega-item grid content-between gap-24 rounded-panel bg-surface-cool p-24">
                      <p className="font-display text-h3 text-ink-brand">{menu.insightsIntro}</p>
                      <Button
                        href={pages.insights[locale]}
                        variant="secondary"
                        arrow
                        onClick={close}
                        className="justify-self-start"
                      >
                        {menu.allInsights}
                      </Button>
                    </div>
                    <ul className="grid grid-cols-2 gap-16">
                      {latest.map((post, i) => (
                        <li
                          key={post.id}
                          className="mega-item"
                          style={{ "--i": i + 1 } as React.CSSProperties}
                        >
                          <NextLink
                            href={postHref(post, locale)}
                            onClick={close}
                            className="group grid gap-12 rounded-panel"
                          >
                            <span className="media-zoom relative block aspect-[16/9] overflow-hidden rounded-panel bg-surface-cool">
                              <Image
                                src={post.image}
                                alt=""
                                fill
                                sizes="22rem"
                                className="object-cover"
                              />
                            </span>
                            <span className="text-ui font-regular text-ink-meta">
                              {post.topic[locale]}
                            </span>
                            <span className="text-button text-ink-brand group-hover:underline">
                              {post.title[locale]}
                            </span>
                          </NextLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                </MegaPanel>
              </li>

              <li>
                <NextLink
                  href={pages.contact[locale]}
                  aria-current={current(pages.contact[locale])}
                  className={cx(
                    navLink,
                    "px-12 text-ui whitespace-nowrap",
                    current(pages.contact[locale]) && "bg-surface-cool text-ink-brand",
                  )}
                >
                  {copy.nav[6].label}
                </NextLink>
              </li>
            </ul>
          </nav>

          <div className="hidden items-center gap-8 xl:flex">
            <div className="relative" onBlur={closeOnBlur}>
              <button
                ref={languageRef}
                type="button"
                aria-expanded={languageOpen}
                aria-controls={languageId}
                onClick={() => toggle("language")}
                className={cx(
                  navLink,
                  "group cursor-pointer gap-4 px-12 text-ui whitespace-nowrap aria-expanded:bg-surface-cool",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  aria-hidden="true"
                  focusable="false"
                  className="size-16 shrink-0"
                  style={{ strokeWidth: "var(--icon-stroke)" }}
                >
                  <circle cx="12" cy="12" r="9" />
                  <ellipse cx="12" cy="12" rx="4" ry="9" />
                  <path d="M3 12h18" />
                </svg>
                {languageCopy[locale].code}
                <span className="sr-only">
                  {` ${languageCopy[locale].name}`}
                  {uiLabels[locale].changeLanguage}
                </span>
                <ChevronDownIcon className={disclosureIcon} />
              </button>
              <div
                id={languageId}
                inert={!languageOpen}
                data-surface="light"
                className={cx(
                  disclosureSurface,
                  "min-w-[10rem]",
                  !languageOpen && disclosureClosed,
                )}
              >
                <LanguageSwitcher
                  locale={locale}
                  variant="dropdown"
                  onNavigate={() => setDisclosure(null)}
                />
              </div>
            </div>

            <div className="relative" onBlur={closeOnBlur}>
              <button
                ref={teamRef}
                type="button"
                aria-expanded={teamOpen}
                aria-controls={panelId}
                onClick={() => toggle("team")}
                className="btn-fx group inline-flex min-h-control cursor-pointer items-center gap-4 rounded-pill bg-action-primary px-16 text-ui font-semibold whitespace-nowrap text-action-primary-fg [--btn-fill:var(--color-action-primary-bg-hover)] aria-expanded:bg-action-primary-hover"
              >
                <span aria-hidden="true" className="btn-fill" />
                <span className="btn-roll">
                  <span className="btn-roll-a">{copy.cta}</span>
                  <span aria-hidden="true" className="btn-roll-b">
                    {copy.cta}
                  </span>
                </span>
                <ChevronDownIcon className={disclosureIcon} />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={panelTitleId}
                inert={!teamOpen}
                data-surface="light"
                className={cx(disclosureSurface, "w-[22rem]", !teamOpen && disclosureClosed)}
              >
                <p id={panelTitleId} className="px-12 py-8 text-ui font-semibold text-ink-brand">
                  {copy.helpTitle}
                </p>
                <HelpChips
                  locale={locale}
                  firstRef={firstChipRef}
                  className="grid grid-cols-2 gap-4"
                  onPick={() => setDisclosure(null)}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            onClick={openDrawer}
            className={cx(navLink, "cursor-pointer gap-8 px-12 text-ui xl:hidden")}
          >
            <MenuIcon open={false} />
            {copy.menu}
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id={drawerId}
        aria-label={copy.menu}
        data-scroll-lock=""
        data-ground="paper"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDrawer();
        }}
        className="drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-none border-0 bg-surface-page p-0 text-ink backdrop:bg-ink/50 backdrop:backdrop-blur-[2px] sm:w-[calc(var(--space-96)*4+var(--space-48))] xl:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="flex h-(--site-header-height) items-center justify-between gap-16 px-gutter sm:px-24">
            <Logo locale={locale} onNavigate={closeDrawer} />
            <button
              type="button"
              onClick={closeDrawer}
              className="inline-flex min-h-control items-center gap-8 rounded-pill px-12 text-ui text-ink transition-colors hover:bg-surface-cool"
            >
              <MenuIcon open />
              {copy.close}
            </button>
          </div>
          <nav aria-label={copy.navLabel} className="px-gutter py-16 sm:px-24">
            {drawerNav(copy.nav)}
          </nav>
          <div className="mt-auto grid gap-24 border-t border-input/30 px-gutter py-24 sm:px-24">
            <div>
              <p className="mb-12 text-ui text-ink-meta">{copy.helpTitle}</p>
              <HelpChips
                locale={locale}
                onPick={closeDrawer}
                className="flex flex-wrap gap-8 [&_a]:rounded-pill [&_a]:border [&_a]:border-input/40"
              />
            </div>
            <Button href={anchors.buildTeam[locale]} arrow onClick={closeDrawer}>
              {copy.cta}
            </Button>
            <div className="flex flex-wrap items-center justify-between gap-12">
              <LanguageSwitcher
                locale={locale}
                variant="names"
                onNavigate={closeDrawer}
                className="-mx-8"
              />
              <p
                lang={locale === "en" ? undefined : "en"}
                className="text-ui font-regular text-ink-meta"
              >
                {english.endorsement}
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
