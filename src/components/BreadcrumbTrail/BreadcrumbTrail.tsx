import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./BreadcrumbTrail.css";

export interface BreadcrumbTrailItem {
  label: string;
  /** Where the item goes. With it the item is a real link. */
  href?: string;
  /** Runs when the item is clicked; an item without `href` is a button (it may do nothing). */
  onSelect?: () => void;
}

export interface BreadcrumbTrailProps extends HTMLAttributes<HTMLElement> {
  /** The trail, first to last. The last item is the current page. */
  items: BreadcrumbTrailItem[];
  /** The navigation landmark's name for screen readers. */
  label?: string;
}

/**
 * BreadcrumbTrail — Figma "Bread crumb" (409:5181).
 * Pink labels with an arrow between them. The last item is the current page: plain text with
 * `aria-current="page"` and no arrow after it. The arrows are hidden from screen readers.
 */
export const BreadcrumbTrail = forwardRef<HTMLElement, BreadcrumbTrailProps>(function BreadcrumbTrail(
  { items, label = "Breadcrumb", className, ...rest },
  ref,
) {
  const classes = ["ds-breadcrumbtrail", className].filter(Boolean).join(" ");

  return (
    <nav ref={ref} className={classes} data-testid="ds-breadcrumbtrail" aria-label={label} {...rest}>
      <ol className="ds-breadcrumbtrail__list">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="ds-breadcrumbtrail__item">
              {last ? (
                <span className="ds-breadcrumbtrail__label" aria-current="page">
                  {item.label}
                </span>
              ) : item.href ? (
                <a className="ds-breadcrumbtrail__label ds-breadcrumbtrail__control" href={item.href} onClick={item.onSelect}>
                  {item.label}
                </a>
              ) : (
                <button type="button" className="ds-breadcrumbtrail__label ds-breadcrumbtrail__control" onClick={item.onSelect}>
                  {item.label}
                </button>
              )}
              {!last && (
                /* Figma "Keyboard arrow right" (409:5181), path copied as it is. */
                <svg
                  className="ds-breadcrumbtrail__arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M6 12L10 8L6 4"
                    stroke="currentColor"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
});
