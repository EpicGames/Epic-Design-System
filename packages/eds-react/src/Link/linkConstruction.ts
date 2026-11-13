import { linkForPagination } from "../internal/specialCases.css";
import {
  linkClasses as linkRecipe,
  linkIconSlot,
  type Variants,
} from "./Link.css";

export type { Variants };

export type LinkRootVariants = Variants;

/**
 * `Link`'s own classes. `base/Link` has no style module, so there is no lower
 * layer to compose, `Link.tsx` applies these directly.
 */
export const linkOwnClasses = {
  root: ({
    size = "md",
    variant = "primary",
    visitedLinkColor,
  }: LinkRootVariants = {}) => linkRecipe({ size, variant, visitedLinkColor }),
  /**
   * Applied unconditionally, independent of `root`, `Link.tsx` still adds
   * this even when `root` itself is withheld (rendered polymorphically as
   * another component's host element).
   */
  paginationHook: linkForPagination,
  /**
   * Applied to the element rendered from the `icon` prop, and to nothing else.
   */
  icon: linkIconSlot,
};

export interface LinkConstruction {
  /**
   * Complete class string for the anchor (or polymorphic host) element,
   * resolving `size`, `variant`, and `visitedLinkColor`.
   *
   * Returns a multi-class string: apply it to `className`, never use it as a
   * CSS selector. Use `linkClasses` for selector-safe single class names.
   */
  root: (variants?: LinkRootVariants) => string;
  /**
   * Carries no styles of its own, `Pagination` (not in scope) pairs it with
   * its own item class on the same element to restyle a `Link` used as a
   * pagination item. `Link` applies it to every rendered link, so include it
   * even outside a `Pagination` context.
   */
  paginationHook: string;
  /**
   * Single class for the icon rendered from the `icon` prop. Carries no styles
   * of its own; `Icon` keys its inline-link alignment (start margin, vertical
   * alignment and offset, text-variant sizing) on it, so only this icon is
   * aligned and icons nested elsewhere in the link's children are not.
   */
  icon: string;
}

/**
 * ## DOM requirements
 *
 * - When `external` is `true`, the `icon` prop selects which affordance
 *   renders next to the label: with no `icon` passed, an arrow glyph (`↗`)
 *   with no class of its own, see ARIA for the attribute it carries; with
 *   an `icon` provided, that icon renders and the arrow does not; with
 *   `icon` explicitly `null`, neither renders.
 * - The external-link accessible label (`externalLabel`) follows the same
 *   split: with `icon` explicitly `null`, it renders as plain, visible text
 *   with no class of its own; otherwise (no `icon`, or an `icon` provided)
 *   it uses `@epicgames/eds-react/classes/VisuallyHidden`'s `root` class with no class
 *   layered on top by `Link`, see that contract for its shape.
 * - Default `:visited` styling depends on ancestor nesting, see Runtime-set
 *   attributes.
 *
 * ## ARIA
 *
 * - The external-link arrow glyph (see DOM requirements, renders only when
 *   no `icon` prop was passed) carries `aria-hidden="true"`; it is
 *   decorative, and the visually-hidden `externalLabel` text is the sole
 *   "opens in a new tab" affordance for assistive tech in that case. With
 *   `icon` explicitly `null`, there is no arrow and no `aria-hidden`, the
 *   now-visible `externalLabel` text is itself the affordance.
 *
 * ## Runtime-set attributes
 *
 * - `visitedLinkColor` left unset relies on ancestor nesting rather than a
 *   class or attribute: nested under `h1`–`h6`, `p`, `span`, `ul`, `ol`, `dl`,
 *   `code`, or an element carrying `@epicgames/eds-react/classes/Text`'s `root` class,
 *   the default matches `visitedLinkColor: true`; outside all of those, the
 *   default is unstyled (inherits color). Browsers additionally restrict
 *   `:visited` to the `color` property and never expose its matched state to
 *   JavaScript, so there is no attribute a consumer can read or set to force
 *   it, only ancestor nesting or an explicit `true`/`false` selection
 *   changes the result.
 *
 * ## Inline CSS custom properties
 *
 * None on `root`. When `icon` is provided, `Link` clones it with a
 * `_sizeVar` prop equal to the `navigation.icon.md` token; which inline
 * custom property that value ends up assigned to is the icon element's own
 * concern (`Icon`'s `iconConstruction.vars.size`, when the icon is `Icon`),
 * `Icon` has no contract in this change.
 */
export const linkConstruction: LinkConstruction = {
  root: variants => linkOwnClasses.root(variants),
  paginationHook: linkOwnClasses.paginationHook,
  icon: linkOwnClasses.icon,
};
