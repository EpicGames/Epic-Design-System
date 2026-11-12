import { dividerClasses as dividerRecipe } from "./Divider.css";

export interface DividerClasses {
  /** The root element. */
  root: string;
  /** Applied to the root element for its orientation. */
  vertical: {
    false: string;
    true: string;
  };
  /** Variant classes, applied to the root element. */
  variant: {
    lowEmphasis: string;
    highEmphasis: string;
  };
}

const { vertical, variant } = dividerRecipe.classNames.variants;

/**
 * Single class names for targeting `Divider` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class string to apply to `className`, use
 * `dividerConstruction` instead.
 */
export const dividerClasses: DividerClasses = {
  root: dividerRecipe.classNames.base,
  vertical,
  variant,
};
