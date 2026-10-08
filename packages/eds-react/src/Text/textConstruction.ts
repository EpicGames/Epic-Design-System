import {
  textClasses,
  type TextColorType,
  type TextVariantType,
  type Variants,
} from "./Text.css";

export type { TextColorType, TextVariantType, Variants };

export type TextRootVariants = {
  variant: TextVariantType;
  /** @default "primary" */
  color?: TextColorType;
  /** @default false */
  marginBlockEnd?: boolean;
  /** @default false */
  noWrap?: boolean;
  overflow?: Variants["overflow"];
};

/**
 * `Text`'s own classes. `Text` composes no lower layer, so `root` here is
 * identical to `textConstruction.root` — `Text.tsx` applies this rather than
 * the construction's slot, matching every other component's convention.
 */
export const textOwnClasses = {
  root: ({
    variant,
    color = "primary",
    marginBlockEnd = false,
    noWrap = false,
    overflow,
  }: TextRootVariants) =>
    textClasses({ variant, color, marginBlockEnd, noWrap, overflow }),
};

export interface TextConstruction {
  /** Complete class string for the root text element. */
  root: (variants: TextRootVariants) => string;
  /** Every `variant` key, in declaration order. */
  variantKeys: TextVariantType[];
  /** Every `color` key, in declaration order. */
  colorKeys: TextColorType[];
}

/**
 * Callable slots return multi-class strings — apply them to `className`, never
 * use them as CSS selectors. Use `textClasses` for selector-safe single class
 * names. `root` is complete: it carries the variant's full ramp plus the base
 * family, weight, antialiasing, and spacing reset composed into it, which is
 * also what makes it the supported way to reapply an EDS ramp to an element
 * whose component's `size={false}` opt-out dropped its built-in typography.
 *
 * Defaults mirror `Text`'s prop defaults, so a call site only needs to name the
 * props it would pass in JSX.
 *
 * ## DOM requirements
 *
 * - The `code-block` variant renders its children inside a nested `<code>`
 *   element, which carries no class of its own — reproducing a code block
 *   requires that wrapper independent of `root`.
 * - `list*` variants key item and nested-list spacing off child combinators
 *   on the root itself: an `<li>` must be a direct child of the root for the
 *   item gap, and a nested `<ul>` must *also* be a direct child of that same
 *   root element — not of an `<li>` — for its indentation and list-style
 *   reset. Nesting the `<ul>` inside an `<li>` instead gets neither.
 * - A `<b>` descendant is bolded, and an `[data-eds-icon]` descendant (as
 *   rendered by `Icon`) is vertically centered — from two different global
 *   rules, each keyed off its own always-present class (not the same one)
 *   rather than a slot of their own.
 *
 * ## ARIA
 *
 * None.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const textConstruction: TextConstruction = {
  root: variants => textOwnClasses.root(variants),
  variantKeys: Object.keys(
    textClasses.classNames.variants.variant
  ) as TextVariantType[],
  colorKeys: Object.keys(
    textClasses.classNames.variants.color
  ) as TextColorType[],
};
