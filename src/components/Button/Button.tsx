import { forwardRef } from "react";
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "outline" | "tertiary";
/** l/m/s: Figma Button (0:4856). full/small: Figma Primary Buttons (238:2153) Size=Full Width / Small. */
export type ButtonSize = "l" | "m" | "s" | "full" | "small";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Has icon */
  hasIcon?: boolean;
  /** Figma: State=Loading — shows the dots, marks the button busy and blocks clicks. */
  loading?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "m",
    hasIcon = false,
    loading = false,
    className,
    children,
    type = "button",
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    hasIcon && "ds-button--hasicon",
    loading && "ds-button--loading",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      // 로딩 중에는 콜백과 form 제출을 모두 막는다.
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    // type 기본값이 submit 이면 form 안의 모든 버튼이 제출 버튼이 된다.
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      {...rest}
      aria-busy={loading || rest["aria-busy"] || undefined}
      aria-disabled={loading || rest["aria-disabled"] || undefined}
      onClick={handleClick}
    >
      {loading ? (
        <>
          <span className="ds-button__sr">{children}</span>
          <span className="ds-button__dots" aria-hidden="true">
            {/* Figma asset "ellipses" (238:2170): 36×8, three r=4 circles. */}
            <svg width="36" height="8" viewBox="0 0 36 8" fill="currentColor" focusable="false">
              <circle className="ds-button__dot ds-button__dot--dim" cx="4" cy="4" r="4" />
              <circle className="ds-button__dot" cx="18" cy="4" r="4" />
              <circle className="ds-button__dot" cx="32" cy="4" r="4" />
            </svg>
          </span>
        </>
      ) : (
        children
      )}
    </button>
  );
});
