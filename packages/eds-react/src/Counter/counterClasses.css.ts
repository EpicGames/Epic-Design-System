import { counterClasses as counterRecipe, rootContainer } from "./Counter.css";

export interface CounterClasses {
  /** The counter badge element. */
  root: string;
  /** Variant color classes, applied to the root element. */
  variant: {
    primary: string;
    secondary: string;
    critical: string;
    warning: string;
    contrast: string;
  };
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Applied to the root element when `shadow` is set. */
  shadow: string;
  /** Applied to the root element depending on `dot`. */
  dot: {
    true: string;
    false: string;
  };
  /**
   * The element wrapping the badge and the child it is positioned against,
   * present only when `Counter` is given `children` to badge.
   */
  rootContainer: string;
}

const { variant, size, shadow, dot } = counterRecipe.classNames.variants;

/**
 * Single class names for targeting `Counter` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class string to apply to `className`, use
 * `counterConstruction` instead.
 */
export const counterClasses: CounterClasses = {
  root: counterRecipe.classNames.base,
  variant,
  size,
  shadow: shadow.true,
  dot,
  rootContainer,
};
