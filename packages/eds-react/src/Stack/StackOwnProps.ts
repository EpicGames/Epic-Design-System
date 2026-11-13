import type { DimensionTokens } from "../theme/themeVars.css";

export type StackOwnProps = {
  /**
   * The gap CSS shorthand property sets the gaps (also called gutters) between rows and columns.
   * @default 16
   */
  gap?: DimensionTokens | 0;
  /** The row-gap CSS property sets the size of the gap (gutter) between an element's rows. */
  rowGap?: DimensionTokens | 0;
  /** The column-gap CSS property sets the size of the gap (gutter) between an element's columns */
  columnGap?: DimensionTokens | 0;
};
