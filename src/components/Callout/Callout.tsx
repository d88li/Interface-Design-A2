import { forwardRef, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Callout.css";

/** Figma "Callout Icons": diamond (235:2573), clock (235:2609), tag (my-assets/icons/Icon Tags.svg). */
export type CalloutIcon = "diamond" | "clock" | "tag";

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  /** Figma: the Semibold lead sentence ("This is a rare find."). */
  title?: ReactNode;
  /** Figma: the Regular body text that follows the lead. */
  children?: ReactNode;
  /** Which callout icon to show. Default: diamond. */
  icon?: CalloutIcon;
}

/**
 * Callout — a static box that highlights one fact (Figma "Callouts", Property Highlight 235:2640).
 * Not interactive. The diamond icon is decorative.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { title, children, icon = "diamond", className, ...rest },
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
      {icon === "clock" ? (
        /* Figma "Callout Icons" clock (357:4728), paths copied as they are. */
        <svg className="ds-callout__icon" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
          <circle className="ds-callout__icon-face ds-callout__icon-stroke" cx="16" cy="16" r="15.25" strokeWidth="1.5" />
          <path
            className="ds-callout__icon-fill"
            d="M29 16C29 18.5712 28.2376 21.0846 26.8091 23.2224C25.3806 25.3603 23.3503 27.0265 20.9749 28.0104C18.5994 28.9944 15.9856 29.2518 13.4638 28.7502C10.9421 28.2486 8.62569 27.0105 6.80761 25.1924C4.98953 23.3743 3.7514 21.0579 3.24979 18.5362C2.74818 16.0144 3.00563 13.4006 3.98957 11.0251C4.97351 8.64968 6.63975 6.61935 8.77759 5.1909C10.9154 3.76244 13.4288 3 16 3V16H29Z"
          />
          <path className="ds-callout__icon-stroke" d="M15.2543 6.32246V16.3225L22.2543 23.3225" strokeWidth="1.5" />
        </svg>
      ) : icon === "tag" ? (
        /* Tag icon from my-assets/icons/Icon Tags.svg (33 viewBox fitted into the 32 box), paths copied as they are. */
        <svg className="ds-callout__icon" viewBox="0 0 33 33" fill="none" aria-hidden="true" focusable="false">
          <path
            className="ds-callout__icon-face ds-callout__icon-stroke"
            d="M2.45169 13.5011L4.50348 4.06446C4.86004 2.42453 6.49253 1.39605 8.12569 1.78244L18.1153 4.14589C19.1073 4.3806 19.9123 5.10305 20.2526 6.06404L23.2413 14.5056C23.3011 14.6745 23.3144 14.8564 23.2798 15.0323L21.5943 23.6042C21.437 24.404 20.961 25.1054 20.2759 25.547L13.6415 29.823C13.186 30.1166 12.5796 29.9939 12.2739 29.5465L2.90588 15.8305C2.44074 15.1495 2.27647 14.307 2.45169 13.5011Z"
          />
          <path
            className="ds-callout__icon-face ds-callout__icon-stroke"
            d="M4.51178 13.2087V3.50001C4.51178 1.82177 5.88848 0.469927 7.56645 0.50051L18.2526 0.695276C19.0305 0.709453 19.7724 1.02525 20.3218 1.57602L31.8738 13.1559C32.2631 13.5462 32.2631 14.1781 31.8738 14.5684L18.9602 27.5132C18.5695 27.9049 17.935 27.9049 17.5443 27.5132L5.3879 15.3274C4.82686 14.765 4.51178 14.003 4.51178 13.2087Z"
          />
          <path
            className="ds-callout__icon-fill"
            d="M6.48157 13.3684V2.81988C6.48157 2.54374 6.70542 2.31988 6.98157 2.31988H18.1704C18.4383 2.31988 18.6951 2.42742 18.883 2.61839L24.2891 8.11061L29.989 13.9013L24.0805 19.8528L18.3806 25.5866L6.77737 14.0784C6.58806 13.8906 6.48157 13.635 6.48157 13.3684Z"
          />
          <circle className="ds-callout__icon-stroke" cx="9.89053" cy="6.29118" r="1.30026" strokeWidth="1.25" />
        </svg>
      ) : (
        /* Figma "Callout Icons" diamond (235:2614): paths copied from the asset, placed at its offset in the 32 box. */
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
      )}
    </div>
  );
});
