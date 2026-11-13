import type { SizeVariant } from "./Checkbox.css";

/** The checked value accepted by Checkbox. */
export type CheckboxCheckedState = boolean | "indeterminate";

/** Framework-independent Checkbox properties. */
export type CheckboxOwnProps<
  Node,
  CheckedState extends CheckboxCheckedState = CheckboxCheckedState,
> = {
  /** Label text. */
  label?: Node;
  /** Description text displayed below the label. */
  description?: Node;
  /** Hide checkbox from screen readers. Use discretionally. */
  "aria-hidden"?: boolean;
  /** Specify a custom label element for the checkbox. */
  "aria-labelledby"?: string;
  /** Specify aria-label for screen readers. This will override `aria-labelledby` prop. */
  "aria-label"?: string;
  /** Specify a custom description element for the checkbox. */
  "aria-describedby"?: string;
  /** Disable the checkbox. */
  disabled?: boolean;
  /** Name used when submitting the checkbox in a form. */
  name?: string;
  /** Value submitted when checked. @default "on" */
  value?: string | number | readonly string[];
  /** Size. @default "md" */
  size?: SizeVariant;
  /** Value in controlled mode. */
  checked?: CheckedState;
  /** Initial value in uncontrolled mode.  */
  defaultChecked?: CheckedState;
  /** Called with the requested checked value. */
  onChange?: (checked: CheckedState) => void;
};
