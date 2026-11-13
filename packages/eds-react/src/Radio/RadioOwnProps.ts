import type { SizeVariant } from "./Radio.css";

/** Framework-independent properties of a radio item. */
export type RadioOwnProps<Node, ButtonProps> = {
  /** Label text. */
  label?: Node;
  /** Description text displayed below the label. */
  description?: Node;
  /** Custom props for the underlying button. */
  buttonProps?: Omit<
    ButtonProps,
    | "ref"
    | "aria-labelledby"
    | "aria-label"
    | "aria-describedby"
    | "disabled"
    | "value"
    | "role"
    | "type"
    | "aria-checked"
    | "data-state"
    | "data-disabled"
  >;
  /** Disabled state. */
  disabled?: boolean;
  /** The value used to identify the radio button within a radio group. Should be unique within the group. */
  value: string;
  /** Specify a custom label element for the radio button. */
  "aria-labelledby"?: string;
  /** Specify a label element for screen readers. */
  "aria-label"?: string;
  /** Specify a custom description element for the radio button. */
  "aria-describedby"?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: SizeVariant;
};
