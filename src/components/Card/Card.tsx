import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

/** Figma: Card type (Default Card, Sleep Card). */
export type CardType = "default" | "sleep";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma: Card type. Leave out for the generic card (a surface that wraps `children`). */
  cardType?: CardType;
  /** Photo for the picture area. Without it the grey placeholder shows. */
  imageSrc?: string;
  imageAlt?: string;
  /** Default: location ("Groveland, California"). Sleep: room ("Bedroom 2"). */
  title?: ReactNode;
  /** Default card, second line ("Yosemite National Park"). */
  subtitle?: ReactNode;
  /** Default card, third line ("Oct 23 - 28"). */
  dates?: ReactNode;
  /** Default card price ("$289"). */
  price?: ReactNode;
  /** Default card price unit ("night"). */
  priceUnit?: ReactNode;
  /** Default card rating ("4.91"). */
  rating?: ReactNode;
  /** Sleep card second line ("2 single beds"). */
  description?: ReactNode;
  /** When set, the whole card is a link to this address. */
  href?: string;
  /** Default card heart button. */
  onFavoriteClick?: () => void;
  children?: ReactNode;
}

/** Heart — Figma imgHeart (238:2496). */
function HeartIcon() {
  return (
    <svg className="ds-card__heart-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
        fill="currentColor"
        fillOpacity="0.3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Star — Figma imgStar1 (238:2506), placed in its 16 box as in Figma. */
function StarIcon() {
  return (
    <svg className="ds-card__star" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        transform="translate(1.0048 0.6704)"
        d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Carousel dots — Figma imgGroup1 (238:2509). Decorative. */
function Dots() {
  return (
    <svg className="ds-card__dots" width="49" height="6" viewBox="0 0 49 6" fill="none" aria-hidden="true">
      <circle className="ds-card__dot ds-card__dot--active" cx="3" cy="3" r="3" fill="currentColor" />
      <circle className="ds-card__dot" cx="14" cy="3" r="3" fill="currentColor" />
      <circle className="ds-card__dot" cx="25" cy="3" r="3" fill="currentColor" />
      <circle className="ds-card__dot" cx="36" cy="3" r="3" fill="currentColor" />
      <circle className="ds-card__dot" cx="47" cy="3" r="2" fill="currentColor" />
    </svg>
  );
}

export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  {
    cardType,
    imageSrc,
    imageAlt = "",
    title,
    subtitle,
    dates,
    price,
    priceUnit,
    rating,
    description,
    href,
    onFavoriteClick,
    className,
    children,
    ...rest
  },
  ref,
) {
  if (!cardType) {
    const classes = ["ds-card", className].filter(Boolean).join(" ");
    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        className={classes}
        data-testid="ds-card"
        title={typeof title === "string" ? title : undefined}
        {...(rest as HTMLAttributes<HTMLDivElement>)}
      >
        {children}
      </div>
    );
  }

  const classes = ["ds-card", `ds-card--${cardType}`, className].filter(Boolean).join(" ");
  const titleContent = href ? (
    <a className="ds-card__link" href={href}>
      {title}
    </a>
  ) : (
    title
  );

  return (
    <article ref={ref} className={classes} data-testid="ds-card" {...rest}>
      <div className="ds-card__media">
        {imageSrc && <img className="ds-card__image" src={imageSrc} alt={imageAlt} />}
        {cardType === "default" && <Dots />}
      </div>

      {cardType === "default" ? (
        <div className="ds-card__body">
          <div className="ds-card__info">
            <h3 className="ds-card__title">{titleContent}</h3>
            {subtitle && <p className="ds-card__meta">{subtitle}</p>}
            {dates && <p className="ds-card__meta">{dates}</p>}
            {(price || priceUnit) && (
              <p className="ds-card__price">
                <span className="ds-card__price-amount">{price}</span> {priceUnit}
              </p>
            )}
          </div>
          {rating && (
            <p className="ds-card__rating">
              <StarIcon />
              <span>{rating}</span>
            </p>
          )}
        </div>
      ) : (
        <div className="ds-card__body ds-card__body--sleep">
          <h3 className="ds-card__room">{titleContent}</h3>
          {description && <p className="ds-card__meta">{description}</p>}
        </div>
      )}

      {/* After the link in the HTML so Tab goes link → heart; placed over the picture by CSS. */}
      {cardType === "default" && (
        <button type="button" className="ds-card__favorite" aria-label="Save to wishlist" onClick={onFavoriteClick}>
          <HeartIcon />
        </button>
      )}
    </article>
  );
});
