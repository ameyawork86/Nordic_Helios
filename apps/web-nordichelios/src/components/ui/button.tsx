import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx, surfaceAttr, type Tone } from "./cx";
import { ArrowRightIcon, SpinnerIcon } from "./icons";

/*
 * Button (PRD 4.3.3, 4.3.4, 6.4.4).
 *
 * Variants: primary (Helios Red, the only action colour) and secondary
 * (Navy outline). On Navy or Spruce pass tone="dark": the primary button
 * then gets the 1px Paper border (P5) and the secondary turns Paper.
 *
 * States
 *   hover    a fill grows from the pointer and the label rolls (Proposed,
 *            redesign); primary to #A82E23, secondary fills with Navy.
 *   active   same colour plus a 2% press scale (Proposed, step 5).
 *   focus    two-part ring from globals.css.
 *   disabled native `disabled`, dashed and muted. Not used by the
 *            team-builder, which validates on press instead (4.3.4, 6.4.3).
 *   loading  aria-disabled, spinner and loading label (6.4.4). The form
 *            announces "Sending" in its own live region.
 *
 * Renders a <button>, or a next/link <a> when `href` is given.
 * No fixed width: a long Finnish label wraps to more lines (4.4.3).
 */

type Variant = "primary" | "secondary";

type CommonProps = {
  variant?: Variant;
  /** Adds an arrow that slides on hover. */
  arrow?: boolean;
  tone?: Tone;
  children: ReactNode;
  className?: string;
};

export type ButtonAsButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: undefined;
    loading?: boolean;
    /** Label while loading, for example "Sending…". Defaults to children. */
    loadingLabel?: ReactNode;
  };

export type ButtonAsLinkProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps | "href"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const base = cx(
  "btn-fx group relative inline-flex min-h-control max-w-full cursor-pointer items-center justify-center gap-8 rounded-control border px-24 py-8 text-center text-button wrap-break-word [--focus-ring-edge:1px]",
  // Subtle press (Proposed, step 5). Duration-based, so it is instant under reduced motion.
  "active:scale-[0.98] data-[preview=active]:scale-[0.98] disabled:pointer-events-none aria-disabled:active:scale-100",
);

/* Hover (Proposed, redesign 17 Dec 2026, after cuberto.com): a fill grows
   from the point where the pointer entered (.btn-fill in effects.css) and
   the label rolls up. Primary fills with color.action.primary.bgHover
   (#A82E23, white text 6.82:1); secondary fills with its border colour and
   its text inverts. The fill colour is --btn-fill. */
const variantClass: Record<Variant, Record<Tone, string>> = {
  primary: {
    light:
      "border-action-primary-edge bg-action-primary text-action-primary-fg [--btn-fill:var(--color-action-primary-bg-hover)] active:bg-action-primary-hover",
    dark: "border-action-primary-edge bg-action-primary text-action-primary-fg [--btn-fill:var(--color-action-primary-bg-hover)] active:bg-action-primary-hover",
  },
  secondary: {
    light:
      "border-action-secondary bg-transparent text-ink-brand [--btn-fill:var(--color-bg-deep)] hover:text-ink-on-deep data-[preview=hover]:text-ink-on-deep data-[preview=active]:text-ink-on-deep",
    dark: "border-action-secondary-on-deep bg-transparent text-ink-on-deep [--btn-fill:var(--color-bg-page)] hover:text-ink-brand data-[preview=hover]:text-ink-brand data-[preview=active]:text-ink-brand",
  },
};

const disabledClass: Record<Tone, string> = {
  light:
    "disabled:cursor-not-allowed disabled:border-dashed disabled:border-input disabled:bg-surface-subtle disabled:text-ink-meta",
  dark: "disabled:cursor-not-allowed disabled:border-dashed disabled:border-ink-secondary-on-deep disabled:bg-transparent disabled:text-ink-secondary-on-deep",
};

/** Arrow that slides on hover (Proposed, step 5). Decorative. */
export function ButtonArrow() {
  return (
    <ArrowRightIcon className="size-16 shrink-0 transition-transform duration-(--motion-duration-base) ease-(--motion-ease-expo) group-hover:translate-x-4 group-data-[preview=hover]:translate-x-4" />
  );
}

/** Fill layer and rolling label. The second copy is aria-hidden. */
function ButtonInner({ children }: { children: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="btn-fill" />
      <span className="btn-roll min-w-0">
        <span className="btn-roll-a">{children}</span>
        <span aria-hidden="true" className="btn-roll-b">
          {children}
        </span>
      </span>
    </>
  );
}

export function buttonClass(
  variant: Variant = "primary",
  tone: Tone = "light",
  className?: string,
) {
  return cx(base, variantClass[variant][tone], disabledClass[tone], className);
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, tone, className, children, arrow, ...rest } = props;
    return (
      <Link
        {...rest}
        {...surfaceAttr(tone)}
        className={buttonClass(variant, tone, className)}
      >
        <ButtonInner>{children}</ButtonInner>
        {arrow && <ButtonArrow />}
      </Link>
    );
  }

  const {
    variant,
    tone,
    className,
    children,
    loading = false,
    loadingLabel,
    type = "button",
    onClick,
    arrow,
    ...rest
  } = props;

  return (
    <button
      {...rest}
      {...surfaceAttr(tone)}
      // While loading the button cannot submit again or run its handler.
      type={loading ? "button" : type}
      onClick={loading ? undefined : onClick}
      aria-disabled={loading || undefined}
      className={buttonClass(variant, tone, cx(loading && "cursor-progress", className))}
    >
      {loading && <SpinnerIcon className="size-16 shrink-0" />}
      <ButtonInner>{loading ? (loadingLabel ?? children) : children}</ButtonInner>
      {arrow && !loading && <ButtonArrow />}
    </button>
  );
}
