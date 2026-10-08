import { iconButtonClasses as iconButtonRecipe } from "./IconButton.css";

export interface IconButtonClasses {
  /** The root element — carries only `IconButton`'s own recipe class. */
  root: string;
  /** Icon color variant classes, applied to the root element. */
  iconColor: {
    primary: string;
    secondary: string;
  };
  /** Applied to the root element for a round shape. */
  round: string;
}

const rootVariants = iconButtonRecipe.classNames.variants;

/**
 * Single class names for targeting `IconButton` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. `root` carries only `IconButton`'s own recipe class, not
 * `base/Button`'s or the `solid` / `ghost` variant's, which are composed in
 * at render time — for the resolved multi-class string, use
 * `iconButtonConstruction` instead.
 */
export const iconButtonClasses: IconButtonClasses = {
  root: iconButtonRecipe.classNames.base,
  iconColor: {
    primary: rootVariants.iconColor.primary,
    secondary: rootVariants.iconColor.secondary,
  },
  round: rootVariants.round.true,
};
