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
 * `Text`'s render-path contract. Defaults mirror `Text`'s prop defaults, so a
 * call site only needs to name the props it would pass in JSX.
 *
 * `root` returns a multi-class string — apply it to `className`, never use it
 * as a CSS selector. Use `textClasses` for selector-safe single class names.
 * The returned value is complete: it carries the variant's full ramp plus the
 * base family, weight, antialiasing, and spacing reset composed into it, which
 * is also what makes it the supported way to reapply an EDS ramp to an element
 * whose component's `size={false}` opt-out dropped its built-in typography.
 *
 * ## DOM requirements
 *
 * None — `Text` is a single element and its classes are self-contained. Nested
 * `<b>` elements get the bold weight through a descendant rule on the composed
 * base, so bolding inside a ramp needs no extra class.
 *
 * ## Runtime-set attributes and inline CSS custom properties
 *
 * None.
 */
export const textConstruction = {
  /** Every `variant` key, in declaration order. */
  variantKeys: Object.keys(
    textClasses.classNames.variants.variant
  ) as TextVariantType[],
  /** Every `color` key, in declaration order. */
  colorKeys: Object.keys(
    textClasses.classNames.variants.color
  ) as TextColorType[],
  root: ({
    variant,
    color = "primary",
    marginBlockEnd = false,
    noWrap = false,
    overflow,
  }: TextRootVariants) =>
    textClasses({ variant, color, marginBlockEnd, noWrap, overflow }),
};
