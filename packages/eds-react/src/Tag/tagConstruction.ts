import { themeVars } from "../theme/themeVars.css";
import { iconConstruction } from "../Icon/iconConstruction";
import { root, label, linkHint, type Variants } from "./Tag.css";

export type { Variants };

export type TagRootVariants = {
  /** @default "low" */
  emphasis?: Variants["emphasis"];
  /** @default "md" */
  size?: Variants["size"];
  /** @default "neutral" */
  color?: Variants["color"];
  /**
   * @default false — `Tag.tsx` instead defaults this to whether the element
   * it renders as (`as`) is inherently interactive (`"button"` or `"a"`); the
   * construction has no `as` of its own, so its default is the CSS-level one:
   * no interactive class.
   */
  interactive?: boolean;
};

/**
 * `Tag`'s own classes. `Tag` composes no other component's classes onto its
 * own elements — the icon it renders is supplied by the consumer, and
 * `Tag.tsx` never applies a class to it, only the runtime-set `vars.iconSize`
 * custom property via `overrideProps`. `tagConstruction` additionally
 * publishes the icon's class (see its `icon` slot) for reproduction outside
 * React, where `Icon`'s own render can't supply it automatically.
 */
export const tagOwnClasses = {
  root: ({
    emphasis = "low",
    size = "md",
    color = "neutral",
    interactive = false,
  }: TagRootVariants = {}) => root({ emphasis, size, color, interactive }),
  label,
  linkHint,
};

export interface TagConstruction {
  /**
   * Complete class string for the root element, resolving the `color ×
   * emphasis` and `color × emphasis × interactive` compound variants that
   * carry Tag's background, text color, and hover/press states.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `tagClasses` for selector-safe single class names.
   */
  root: (variants?: TagRootVariants) => string;
  /** The label `<span>`. */
  label: string;
  /** The link-hint chevron, rendered when `interactive` and `showLinkHint`. */
  linkHint: string;
  /**
   * Complete class string for the icon element passed via the `icon` prop —
   * `Icon`'s own root class at its default `color`, which `Tag.tsx` never
   * overrides. `Tag.tsx` itself applies no class here (see `tagOwnClasses`)
   * — this slot exists so a reproduction outside React can still supply the
   * class `Icon`'s own render would have added.
   */
  icon: string;
  /**
   * The inline CSS custom property Tag sets on the icon element passed via
   * the `icon` prop, as a `var(--name)` reference. To set it yourself, assign
   * the custom property inside the reference: `var(--x)` → `style="--x:
   * 16px"`.
   *
   * `Tag` clones the `icon` element to set `vars.iconSize` to the
   * `status.icon.primary` token at `md`, `lg`, or `2xl` for `size` `sm`,
   * `md`, or `lg` respectively. Values are the consumer's to assign — the
   * contract exports the name only.
   */
  vars: { iconSize: typeof iconConstruction.vars.size };
}

/**
 * ## DOM requirements
 *
 * - The link-hint element must be a descendant of the root: its per-size
 *   dimensions come from descendant selectors keyed off the root's size
 *   class. The label element carries no such dependency — its own style has
 *   no selector referencing the root, so its position relative to the root
 *   is conventional, not required by any CSS rule.
 * - The icon passed via the `icon` prop must carry `Icon`'s own root class
 *   (see the `icon` slot) for Tag's margin and vertical-translate override
 *   to apply — a bare `<svg>` without that class keeps its own default
 *   spacing.
 * - Rendering the root as a native `<button>` zeroes out its own padding,
 *   since a `:is(button)` rule assumes the browser's default button box; the
 *   size variant then re-applies only the inline padding. This follows from
 *   the element chosen via `as`, not from a separate class.
 * - On coarse-pointer devices, `size="sm"` and `size="md"` expand the root's
 *   hit area with a `::after` pseudo-element; `size="lg"` has no such rule.
 *   No extra DOM node is needed to reproduce it.
 *
 * ## ARIA
 *
 * - Tag sets no `role`, `tabIndex`, or other ARIA attribute itself. Rendering
 *   `as="button"` or `as="a"` gets native semantics from the element itself.
 *   Setting `interactive: true` on any other element only changes the cursor
 *   and hover/press colors — the consumer must add their own `role` and
 *   keyboard handling for the result to be an accessible control.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.iconSize` on the icon element passed via the `icon` prop. See the
 *   `vars` slot above for the values Tag assigns.
 */
export const tagConstruction: TagConstruction = {
  root: variants => tagOwnClasses.root(variants),
  label: tagOwnClasses.label,
  linkHint: tagOwnClasses.linkHint,
  icon: iconConstruction.root(),
  vars: { iconSize: iconConstruction.vars.size },
};

export const tagIconSizes = {
  lg: themeVars.status.icon.primary["2xl"],
  md: themeVars.status.icon.primary.lg,
  sm: themeVars.status.icon.primary.md,
};
