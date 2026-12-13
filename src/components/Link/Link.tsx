import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";
import { useText } from "../../lib/i18n";

/** Figma: Type (Subtle Link, Legal Link). */
export type LinkVariant = "subtle" | "legal";
/** Figma: Size (Small, Medium). */
export type LinkSize = "sm" | "md";

interface LinkBaseProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Removes `href` so the link does not go anywhere. */
  disabled?: boolean;
  /** Opens in a new window and tells screen readers that it does. */
  external?: boolean;
  children?: ReactNode;
}

/**
 * Only the combinations drawn in Figma (238:2309 "Links") are allowed:
 * subtle + md (chevron optional), subtle + sm, legal + sm.
 */
export type LinkProps = LinkBaseProps &
  (
    | { variant?: "subtle"; size?: "md"; /** Figma: Icon — chevron after the text. */ icon?: boolean }
    | { variant?: "subtle"; size: "sm"; icon?: false }
    | { variant: "legal"; size?: "sm"; icon?: false }
  );

/** Chevron — Figma "Keyboard arrow right" (238:2316). */
function ChevronIcon() {
  return (
    <svg className="ds-link__icon" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * A text link. Use it only to go to another page — to run an action, use Button.
 *
 * When disabled, it removes `href` and adds `aria-disabled`. `<a>` has no disabled attribute, so
 * changing only the class would still take you to the page when clicked.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = "subtle", size, icon = false, disabled = false, external = false, className, children, href, target, rel, ...rest },
  ref,
) {
  const t = useText();
  const resolvedSize: LinkSize = size ?? (variant === "legal" ? "sm" : "md");
  const showIcon = Boolean(icon) && variant === "subtle" && resolvedSize === "md";
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    `ds-link--${resolvedSize}`,
    disabled && "ds-link--disabled",
    external && "ds-link--external",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      href={disabled ? undefined : href}
      role={disabled ? "link" : undefined}
      aria-disabled={disabled || undefined}
      target={external ? (target ?? "_blank") : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      {...rest}
    >
      <span className="ds-link__text">{children}</span>
      {showIcon ? <ChevronIcon /> : null}
      {external ? (
        <>
          <svg className="ds-link__external" viewBox="0 0 16 16" width="12" height="12" aria-hidden focusable="false">
            <path d="M9 3h4v4M13 3L7 9M11 9.5V13H3V5h3.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="ds-link__sr">{t.newWindow}</span>
        </>
      ) : null}
    </a>
  );
});
