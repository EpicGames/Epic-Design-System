import type { Variant } from "./dividerConstruction";

export type DividerOwnProps = {
  /**
   * Present as a vertical divider element. Supported in two contexts:
   * in inline flow, where it paints a rule at the height of the surrounding
   * text; and as a flex or grid item, where it takes the height of the row
   * it sits in and adds no height of its own to that row. Setting an
   * explicit height, or overriding `align-self`, through `className` or
   * `style` takes over the divider's height.
   */
  vertical?: boolean;
  /**
   * Whether the component is purely decorative. When true, accessibility-related attributes
   * are updated so that the rendered element is removed from the accessibility tree.
   */
  decorative?: boolean;
  /**
   * Variant.
   * @default "lowEmphasis"
   */
  variant?: Variant;
};
