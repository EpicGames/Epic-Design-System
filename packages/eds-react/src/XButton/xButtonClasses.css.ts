import { root, icon } from "./XButton.css";

export interface XButtonClasses {
  /**
   * The root element.
   *
   * This is the `root` recipe's own class only. The class `XButton` actually
   * applies also carries the reset styles composed into the recipe's base and
   * the `variant × inverse` compound variant classes, neither of which a
   * single class name can express. Use `xButtonConstruction.root()` for the
   * complete value.
   */
  root: string;
  /** Variant classes, applied to the root element. */
  variant: {
    ghost: string;
    solid: string;
  };
  /** `inverse` variant classes, applied to the root element. */
  inverse: {
    false: string;
    true: string;
  };
  /** Size variant classes, applied to the root element. */
  size: {
    xl: string;
    lg: string;
    md: string;
    sm: string;
    xs: string;
    xxs: string;
  };
  /** `noDisabledOpacity` variant classes, applied to the root element. */
  noDisabledOpacity: {
    false: string;
    true: string;
  };
  /** The icon element. */
  icon: string;
}

const variants = root.classNames.variants;

/**
 * Single class names for targeting `XButton` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class string — including the reset styles
 * and the `variant × inverse` compound variants `XButton` composes into its
 * root — use `xButtonConstruction` instead.
 */
export const xButtonClasses: XButtonClasses = {
  root: root.classNames.base,
  variant: {
    ghost: variants.variant.ghost,
    solid: variants.variant.solid,
  },
  inverse: {
    false: variants.inverse.false,
    true: variants.inverse.true,
  },
  size: {
    xl: variants.size.xl,
    lg: variants.size.lg,
    md: variants.size.md,
    sm: variants.size.sm,
    xs: variants.size.xs,
    xxs: variants.size.xxs,
  },
  noDisabledOpacity: {
    false: variants.noDisabledOpacity.false,
    true: variants.noDisabledOpacity.true,
  },
  icon,
};
