import { root, label, linkHint, type Variants } from "./Tag.css";

export interface TagClasses {
  /**
   * The root recipe's own class only — it does not carry the reset styles
   * composed into the recipe's base, which a single class name cannot
   * express, nor any compound-variant class. Use `tagConstruction.root()`
   * for the complete value.
   */
  root: string;
  /** Emphasis classes, applied to the root element. */
  emphasis: Record<NonNullable<Variants["emphasis"]>, string>;
  /** Size classes, applied to the root element. */
  size: Record<NonNullable<Variants["size"]>, string>;
  /** Color classes, applied to the root element. */
  color: Record<NonNullable<Variants["color"]>, string>;
  /**
   * Applied to the root element when the tag is interactive. Every `color ×
   * emphasis` pair also assigns a compound-variant hover/press state when
   * this class is present, which is not representable as a single class. Use
   * `tagConstruction.root()` for the complete value.
   */
  interactive: string;
  /** The label `<span>`. */
  label: string;
  /** The link-hint chevron, rendered when `interactive` and `showLinkHint`. */
  linkHint: string;
}

const { emphasis, size, color, interactive } = root.classNames.variants;

/**
 * Single class names for targeting `Tag` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the reset styles and the `color × emphasis` compound variants
 * composed into the root — use `tagConstruction` instead.
 */
export const tagClasses: TagClasses = {
  root: root.classNames.base,
  emphasis,
  size,
  color,
  interactive: interactive.true,
  label,
  linkHint,
};

export { tagIconSizes } from "./tagConstruction";
