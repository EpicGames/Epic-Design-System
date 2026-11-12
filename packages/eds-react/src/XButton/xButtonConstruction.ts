import { root, icon, type Variants } from "./XButton.css";

export type { Variants };

export type XButtonRootVariants = {
  /**
   * Pass `false` to omit the built-in size styling, so it can be driven
   * responsively from your own stylesheet.
   * @default "sm"
   */
  size?: Variants["size"] | false;
  /** @default "ghost" */
  variant?: Variants["variant"];
  /** @default false */
  inverse?: Variants["inverse"];
  /**
   * Set by a parent that already applies its own disabled opacity, such as
   * `Tag`, so the two don't compound.
   * @default false
   */
  noDisabledOpacity?: Variants["noDisabledOpacity"];
};

/**
 * `XButton` composes no lower layer, so these are the same complete classes as
 * `xButtonConstruction`'s. `XButton.tsx` applies these rather than the published
 * construction, matching every other component's render path.
 */
export const xButtonOwnClasses = {
  root: ({
    size = "sm",
    inverse = false,
    variant = "ghost",
    noDisabledOpacity = false,
  }: XButtonRootVariants = {}) =>
    root({
      size: size === false ? undefined : size,
      inverse,
      variant,
      noDisabledOpacity,
    }),
  icon,
};

export interface XButtonConstruction {
  /**
   * Complete class string for the root element, resolving the
   * `variant × inverse` compound variants that control hover and disabled
   * colors, and carrying the reset styles composed into the recipe's base.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `xButtonClasses` for selector-safe single class names.
   */
  root: (variants?: XButtonRootVariants) => string;
  /** The icon element, sized from the root's `size` class via a descendant selector. */
  icon: string;
}

/**
 * ## DOM requirements
 *
 * - The icon must be a rendered descendant of the root: its per-size
 *   dimensions come from descendant selectors keyed on the root's `size`
 *   class.
 * - `size="sm"`, `size="xs"`, and `size="xxs"` grow the hit target with a
 *   `::after` pseudo-element positioned via `inset`; no extra markup is
 *   required.
 *
 * ## ARIA
 *
 * `XButton` renders no visible label, so `aria-label` is required on the root.
 *
 * ## Runtime-set attributes
 *
 * - `data-disabled="true"` on the root. The stylesheet's disabled and hover
 *   selectors key off `[data-disabled="true"]` exclusively — never `:disabled` —
 *   so a polymorphic `as` element that renders as something other than
 *   `<button>` still needs the data attribute even though it has no native
 *   `disabled` support.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const xButtonConstruction: XButtonConstruction = {
  root: variants => xButtonOwnClasses.root(variants),
  icon: xButtonOwnClasses.icon,
};
