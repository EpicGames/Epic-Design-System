import {
  textClasses as textRecipe,
  type TextColorType,
  type TextVariantType,
} from "./Text.css";
import { textVariantRamps } from "./variant-styles";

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
  /** Applied to the root element when `marginBlockEnd` is true. */
  marginBlockEnd: string;
  /** Applied to the root element when `noWrap` is true. */
  noWrap: string;
  /** Overflow-handling classes, applied to the root element. */
  overflow: {
    hidden: string;
    ellipsis: string;
  };
}

const { color, marginBlockEnd, noWrap, overflow } =
  textRecipe.classNames.variants;

/**
 * Single class names for targeting `Text`'s type ramps from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name that the shipped package renders, safe
 * to use as a CSS selector. A single-class rule ties on specificity with the
 * component's own rule, so source order would decide the winner — scope your
 * selector (for example `.my-container .<ramp>`) to outrank it. To *apply* a
 * complete EDS ramp to your own element — including after a component's
 * `size={false}` opt-out dropped its built-in typography — use
 * `textConstruction.root({ variant })`, which also carries the composed base
 * (family, weight, antialiasing) these single names cannot.
 *
 * Resolve every value from the `@epicgames/eds-react` you have installed. The names are
 * generated at build time and carry a version-derived prefix, so a literal is
 * build- and version-scoped and may not survive an upgrade. The key is the
 * stable part: copying a resolved literal into a stylesheet, a test, or a
 * snapshot is unsupported.
 */
export const textClasses: TextClasses = {
  root: textRecipe.classNames.base,
  variant: {
    ...textVariantRamps,
    // The empty ramp is a plain recipe style rather than a class reference, so
    // the recipe's own name for it is real and rendered.
    inherit: textRecipe.classNames.variants.variant.inherit,
  },
  color,
  marginBlockEnd: marginBlockEnd.true,
  noWrap: noWrap.true,
  overflow: {
    hidden: overflow.hidden,
    ellipsis: overflow.ellipsis,
  },
};
