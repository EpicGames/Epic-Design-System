import { radioGroup } from "./RadioGroup.css";

export interface RadioGroupClasses {
  /** The root element — the `role="radiogroup"` element. */
  root: string;
  /**
   * Size variant classes, applied to the root element. Each carries no
   * styles of its own — see `radioGroupConstruction`'s "DOM requirements"
   * note.
   */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
}

const rootVariants = radioGroup.classNames.variants;

/**
 * Single class names for targeting `RadioGroup` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class string to apply to `className` —
 * including the classes `RadioGroup` composes from `Stack` — use
 * `radioGroupConstruction` instead.
 */
export const radioGroupClasses: RadioGroupClasses = {
  root: radioGroup.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
};
