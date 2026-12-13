import { forwardRef, useId, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "../Button/Button";
import { Link } from "../Link/Link";
import { RadioButton } from "../RadioButton/RadioButton";
import "./PaymentCard.css";

/** One choice in the card: a label on the left, a radio on the right, a divider below. */
export interface PaymentCardOption {
  value: string;
  label: ReactNode;
  /** Small grey line under the label ("4 payments of $500 …"). */
  description?: ReactNode;
  /** Link under the description ("More Info"). Without `linkHref` it goes nowhere. */
  linkLabel?: ReactNode;
  linkHref?: string;
}

/** raised: the white card with a shadow (406:5138). outlined: grey border, no fill, no shadow (357:4723, 357:4725). */
export type PaymentCardAppearance = "raised" | "outlined";

export interface PaymentCardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** Figma 406:5138 is raised; the "2." and "3." frames are outlined. */
  appearance?: PaymentCardAppearance;
  /** The step number shown before the title ("1."). */
  step: number;
  /** Figma: "Choose when to pay". */
  title: ReactNode;
  options?: PaymentCardOption[];
  /** Controlled selected option value. */
  selected?: string;
  /** Selected option value on first render. */
  defaultSelected?: string;
  onSelectedChange?: (value: string) => void;
  /** The button at the bottom right ("Next"). Left out when empty. */
  actionLabel?: ReactNode;
  /** Called when the "Next" button is pressed. */
  onAction?: () => void;
}

/**
 * PaymentCard — one numbered checkout step (Figma "Payment card" 406:5138).
 * The radios work as a pair: selecting one unselects the others.
 */
export const PaymentCard = forwardRef<HTMLElement, PaymentCardProps>(function PaymentCard(
  { appearance = "raised", step, title, options = [], selected, defaultSelected, onSelectedChange, actionLabel, onAction, className, ...rest },
  ref,
) {
  const name = useId();
  const [inner, setInner] = useState(defaultSelected);
  const current = selected ?? inner;
  const choose = (value: string) => {
    if (selected === undefined) setInner(value);
    onSelectedChange?.(value);
  };
  const classes = ["ds-paymentcard", `ds-paymentcard--${appearance}`, className].filter(Boolean).join(" ");

  return (
    <section ref={ref} className={classes} data-testid="ds-paymentcard" {...rest}>
      <ol className="ds-paymentcard__title" start={step}>
        <li>{title}</li>
      </ol>
      {options.map((option) => {
        const id = `${name}-${option.value}`;
        const detailed = Boolean(option.description || option.linkLabel);
        return (
          <div key={option.value} className={`ds-paymentcard__option${detailed ? " ds-paymentcard__option--detailed" : ""}`}>
            <div className="ds-paymentcard__option-text">
              <label className="ds-paymentcard__label" htmlFor={id}>
                {option.label}
              </label>
              {detailed && (
                <div className="ds-paymentcard__details">
                  {option.description && <p className="ds-paymentcard__description">{option.description}</p>}
                  {option.linkLabel && (
                    <Link variant="subtle" size="sm" href={option.linkHref}>
                      {option.linkLabel}
                    </Link>
                  )}
                </div>
              )}
            </div>
            <RadioButton
              id={id}
              name={name}
              value={option.value}
              checked={current === option.value}
              onChange={() => choose(option.value)}
            />
          </div>
        );
      })}
      {actionLabel && (
        <div className="ds-paymentcard__action">
          <Button variant="secondary" size="small" onClick={() => onAction?.()}>
            {actionLabel}
          </Button>
        </div>
      )}
    </section>
  );
});
