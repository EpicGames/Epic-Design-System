import type { Variants } from "./Counter.css";

export type CounterOwnProps<Child, DotLabel = Child> = {
  /** The value. */
  value: number | string;
  /** The Counter will be rendered relative to this node. */
  children?: Child;
  /** Hidden label to be displayed for screen readers when using the dot variant. */
  dotLabel?: DotLabel;
  /**
   * Size
   * @default "md"
   */
  size?: Variants["size"];
  /** Display a box-shadow. */
  shadow?: boolean;
  /** Display only a dot without visible value. */
  dot?: boolean;
  /**
   * Variant.
   * @default "primary"
   **/
  variant?: Variants["variant"];
};
