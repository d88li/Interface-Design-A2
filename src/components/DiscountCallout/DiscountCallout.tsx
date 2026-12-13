import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./DiscountCallout.css";

export interface DiscountCalloutProps extends HTMLAttributes<HTMLDivElement> {
  /** The bold sentence ("Get $200 USD in Airbnb credit after your stay"). */
  children?: ReactNode;
}

/**
 * DiscountCallout — Figma "Discount Callout" (409:5182).
 * A pink box with the tag icon and one bold sentence. Static: nothing in it is pressable.
 */
export const DiscountCallout = forwardRef<HTMLDivElement, DiscountCalloutProps>(function DiscountCallout(
  { children, className, ...rest },
  ref,
) {
  const classes = ["ds-discountcallout", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-discountcallout" {...rest}>
      {/* Figma "Callout Icons" Icon Type=Tags (Group 2, 502d48f5….svg), paths copied as they are (plan Q-02 A). */}
      <svg
        className="ds-discountcallout__icon"
        viewBox="0 0 33.2441 31.8723"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="ds-discountcallout__icon-face ds-discountcallout__icon-stroke"
          d="M3.02996 13.5011L5.08174 4.06446C5.43831 2.42453 7.07079 1.39605 8.70395 1.78244L18.6936 4.14589C19.6856 4.3806 20.4906 5.10305 20.8308 6.06404L23.8196 14.5056C23.8794 14.6745 23.8927 14.8564 23.8581 15.0323L22.1725 23.6042C22.0152 24.404 21.5393 25.1054 20.8541 25.547L14.2197 29.823C13.7642 30.1166 13.1578 29.9939 12.8522 29.5465L3.48415 15.8305C3.019 15.1495 2.85473 14.307 3.02996 13.5011Z"
        />
        <path
          className="ds-discountcallout__icon-face ds-discountcallout__icon-stroke"
          d="M5.09005 13.2087V3.50001C5.09005 1.82177 6.46675 0.469928 8.14471 0.500511L18.8309 0.695276C19.6087 0.709453 20.3506 1.02525 20.9001 1.57602L32.452 13.1559C32.8414 13.5462 32.8414 14.1781 32.452 14.5684L19.5385 27.5132C19.1478 27.9049 18.5133 27.9049 18.1226 27.5132L5.96616 15.3274C5.40512 14.765 5.09005 14.003 5.09005 13.2087Z"
        />
        <path
          className="ds-discountcallout__icon-fill"
          d="M7.05983 13.3684V2.81988C7.05983 2.54374 7.28369 2.31988 7.55983 2.31988H18.7486C19.0166 2.31988 19.2733 2.42742 19.4613 2.61839L24.8674 8.11061L30.5673 13.9013L24.6588 19.8528L18.9589 25.5866L7.35564 14.0784C7.16632 13.8906 7.05983 13.635 7.05983 13.3684Z"
        />
        <circle className="ds-discountcallout__icon-stroke" cx="10.4688" cy="6.29118" r="1.30026" strokeWidth="1.25" fill="none" />
      </svg>
      <p className="ds-discountcallout__text">{children}</p>
    </div>
  );
});
