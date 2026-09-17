import {
  textClasses as textRecipe,
  type TextColorType,
  type TextVariantType,
} from "./Text.css";

export interface TextClasses {
  /**
   * The root text element.
   *
   * This is the recipe's own class only — the class `Text` actually applies
   * also carries the spacing reset composed into the recipe's base. Use
   * `textConstruction.root()` for the complete value.
   */
  root: string;
  /**
   * Variant type-ramp classes, applied to the root element.
   *
   * Each value is the ramp's own class only, carrying the size, line-height,
   * and letter-spacing that vary per ramp. The family, weight, and
   * antialiasing every ramp shares live in classes composed into the ramp,
   * which a single selector-safe name cannot carry — use
   * `textConstruction.root({ variant })` for the complete applied value.
   * `inherit` is the empty ramp: it applies no typography, which is what an
   * opted-out component's text uses.
   */
  variant: Record<TextVariantType, string>;
  /** Foreground color classes, applied to the root element. */
  color: Record<TextColorType, string>;
}

const { variant, color } = textRecipe.classNames.variants;

/**
 * Single class names for targeting `Text`'s type ramps from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, safe to use as a CSS selector. To
 * *apply* a complete EDS ramp to your own element — including after a
 * component's `size={false}` opt-out dropped its built-in typography — use
 * `textConstruction.root({ variant })`, which also carries the composed base
 * (family, weight, antialiasing) these single names cannot.
 */
export const textClasses: TextClasses = {
  root: textRecipe.classNames.base,
  variant,
  color,
};
