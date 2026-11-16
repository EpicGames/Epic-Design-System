import type { Variants } from "./progressIndicatorConstruction";

export type ProgressIndicatorOwnProps<
  Node,
  Variant extends Variants["variant"] = "linear",
> = {
  label?: Node;
  /** ARIA role, set to "progressbar" by default, which should only be used to
   * indicate progress, such as loading or percent completion of a task.
   *
   * To indicate a numeric value that varies within a defined range, such as
   * disk usage, set this to "meter".
   *
   * @default "progressbar"
   */
  role?: "progressbar" | "meter";

  /**
   * Variant.
   * @default "linear"
   */
  variant?: Variant;

  /**
   * Display error state in linear variant.
   */
  error?: Variant extends "linear" ? string : undefined;

  /** Current value, or undefined to render in indeterminate state. */
  value?: number;

  /**
   * Value formatter.
   * @default (value: number) => (value / max).toLocaleString(locale, { style: "percent" })
   */
  valueFormatter?: (value: number) => Node;

  /**
   * Label position. Only supported with circular variant.
   * @default "end"
   */
  labelPosition?: "start" | "end";

  /**
   * Maximum value
   * @default 100
   */
  max?: number;

  /** Assistive technologies often present the value of `aria-valuenow` as a percentage. If this would not be accurate use this property to make the progress bar value understandable. */
  "aria-valuetext"?: string;

  /** Allows hiding the whole component from assistive technologies when used for presentational purposes. */
  "aria-hidden"?: boolean;
};
