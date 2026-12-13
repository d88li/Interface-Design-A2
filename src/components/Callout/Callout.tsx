import { forwardRef, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: the Semibold lead sentence ("This is a rare find."). */
  title?: ReactNode;
  /** Figma: the Regular body text that follows the lead. */
  children?: ReactNode;
}

/**
 * Callout — a static box that highlights one fact (Figma "Callouts", Property Highlight 235:2640).
 * Not interactive. The diamond icon is decorative.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { title, children, className, ...rest },
  ref,
) {
  const clipId = `ds-callout-clip-${useId().replace(/:/g, "")}`;
  const classes = ["ds-callout", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout" {...rest}>
      <p className="ds-callout__text">
        {title != null && (
          <>
            <span className="ds-callout__title">{title}</span>{" "}
          </>
        )}
        {children}
      </p>
      {/* Figma "Callout Icons" (235:2614): paths copied from the asset, placed at its offset in the 32 box. */}
      <svg
        className="ds-callout__icon"
        viewBox="-0.562 -0.504 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M15.4415 30.3859L0.0664263 9.79045L30.8082 9.79045L15.4415 30.3859Z" />
          </clipPath>
        </defs>
        <path
          className="ds-callout__icon-fill"
          d="M9.43586 2.57081L3.41296 10.1451L15.5663 25.7143L27.4741 10.1451L21.3296 2.57081H9.43586Z"
        />
        <path
          className="ds-callout__icon-stroke"
          d="M15.4415 30.3859L0.0664257 9.79045L30.8082 9.79045L15.4415 30.3859Z"
          strokeWidth="2.38321"
          clipPath={`url(#${clipId})`}
        />
        <path className="ds-callout__icon-stroke" d="M0.452094 10.126L8.6324 0.595801H21.9103L30.435 10.13" strokeWidth="1.1916" />
        <path className="ds-callout__icon-stroke" d="M8.77777 0.782981L15.4484 29.542L22.1054 0.782981" strokeWidth="1.1916" />
      </svg>
    </div>
  );
});
