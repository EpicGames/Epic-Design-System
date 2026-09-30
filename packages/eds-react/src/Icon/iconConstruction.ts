import { iconClasses, iconSizeVar, type Color } from "./Icon.css";

export type { Color };

export type IconRootVariants = {
  /** @default "inherit" — no colour class is applied. */
  color?: Color;
};

export interface IconConstruction {
  /** Every `color` key, in declaration order. */
  colorKeys: Color[];
  /**
   * Complete class string for the root SVG element.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `iconClasses` for selector-safe single class names.
   */
  root: (variants?: IconRootVariants) => string;
  /**
   * The icon's size custom property. Assign a dimension token reference such
   * as `themeVars.size.dimension[24]`; both width and height read it.
   */
  vars: { size: string };
}

/**
 * ## DOM requirements
 *
 * Apply `root` to an SVG with `data-eds-icon`. Text and Link use that
 * attribute and the SVG descendant relationship for alignment rules.
 *
 * ## ARIA
 *
 * Stable Icon is decorative by default and sets `aria-hidden="true"`; a
 * consumer supplying a semantic SVG attribute may override it.
 *
 * ## Runtime-set attributes
 *
 * `data-eds-icon` must be present for shared text-alignment styling.
 *
 * ## Inline CSS custom properties
 *
 * Assign `vars.size` to a dimension value. The stable default is
 * `themeVars.size.dimension[24]`.
 */
export const iconConstruction: IconConstruction = {
  /** Every `color` key, in declaration order. */
  colorKeys: Object.keys(iconClasses.classNames.variants.color) as Color[],
  root: ({ color }: IconRootVariants = {}) => iconClasses({ color }),
  /**
   * The icon's size, as a `var(--name)` reference. Both `width` and `height` read
   * it. Defaults to the `24` dimension token; every EDS component that renders an
   * icon at a non-default size assigns it inline.
   */
  vars: { size: iconSizeVar },
};
