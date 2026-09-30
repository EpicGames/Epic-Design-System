import { iconClasses as iconRecipe, type Color } from "./Icon.css";

export interface IconClasses {
  /** The root SVG element. */
  root: string;
  /** Foreground color classes, applied to the root SVG element. */
  color: Record<NonNullable<Color>, string>;
}

const { color } = iconRecipe.classNames.variants;

/**
 * Single class names for targeting Icon from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, safe to use as a CSS selector. To
 * apply Icon's complete styling, including the recipe base, use
 * `iconConstruction.root()` instead.
 */
export const iconClasses: IconClasses = {
  root: iconRecipe.classNames.base,
  color,
};
