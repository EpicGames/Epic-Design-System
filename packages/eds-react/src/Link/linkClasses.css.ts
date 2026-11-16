import { linkForPagination } from "../internal/specialCases.css";
import { linkClasses as linkRecipe, linkIconSlot } from "./Link.css";

export interface LinkClasses {
  /** The root anchor (or polymorphic host) element. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Emphasis variant classes, applied to the root element. */
  variant: {
    primary: string;
    secondary: string;
  };
  /** Explicit `:visited` color classes, applied to the root element. */
  visitedLinkColor: {
    true: string;
    false: string;
  };
  /**
   * Applied unconditionally to the root element. Carries no styles of its
   * own, `Pagination` (not in scope) targets it from its own stylesheet.
   */
  paginationHook: string;
  /**
   * Applied to the icon rendered from the `icon` prop. Carries no styles of
   * its own; `Icon`'s inline-link alignment is keyed on it.
   */
  icon: string;
}

const variants = linkRecipe.classNames.variants;

/**
 * Single class names for targeting `Link` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className`,
 * use `linkConstruction` instead.
 */
export const linkClasses: LinkClasses = {
  root: linkRecipe.classNames.base,
  size: {
    lg: variants.size.lg,
    md: variants.size.md,
    sm: variants.size.sm,
  },
  variant: {
    primary: variants.variant.primary,
    secondary: variants.variant.secondary,
  },
  visitedLinkColor: {
    true: variants.visitedLinkColor.true,
    false: variants.visitedLinkColor.false,
  },
  paginationHook: linkForPagination,
  icon: linkIconSlot,
};
