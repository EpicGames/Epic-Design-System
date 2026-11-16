import type * as CSS from "csstype";
import type { Variants } from "./1-stack.css";

export type StackOwnProps = {
  /** The gap CSS shorthand property sets the gaps (also called gutters) between rows and columns. */
  gap?: CSS.Properties<string | number>["gap"];
  /** The column-gap CSS property sets the size of the gap (gutter) between an element's columns */
  columnGap?: CSS.Properties<string | number>["columnGap"];
  /** The row-gap CSS property sets the size of the gap (gutter) between an element's rows. */
  rowGap?: CSS.Properties<string | number>["rowGap"];
  /**
   * The flex-direction CSS property sets how flex items are placed in the flex container defining the main axis and the direction (normal or reversed).
   * @default "column"
   */
  direction?: Variants["direction"];
  /** Sets `flex-wrap: nowrap`. [MDN docs](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap). */
  noWrap?: Variants["noWrap"];
  /**
   * The CSS align-items property sets the align-self value on all direct children as a group. In flexbox, it controls the alignment of items on the cross axis.
   * @default "stretch"
   */
  align?: Variants["align"];
  /**
   * The CSS justify-content property defines how the browser distributes space between and around content items along the main axis of a flex container and the inline axis of grid and multicol containers.
   *
   * `"baseline"` is deprecated: `justify-content` has no baseline value, so it lays children out like `"start"`. Use `align="baseline"` to align children on their text baseline.
   * @default "start"
   */
  justify?: Variants["justify"];
};
