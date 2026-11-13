import type { SwitchSizeVariants } from "./switchConstruction";

/** Framework-independent properties of a switch. */
export type SwitchOwnProps<Node, ButtonProps> = {
  /** Visible label content. */
  label?: Node;
  /** Value when used as controlled component. */
  checked?: boolean;
  /** Initial value when used as uncontrolled component. */
  defaultChecked?: boolean;
  /** Whether interaction is disabled. */
  disabled?: boolean;
  /** Name used when submitting the associated form. */
  name?: string;
  /** Called with the requested checked state. */
  onChange?: (checked: boolean) => void;
  /** Whether the switch must be checked for the form to be valid. */
  required?: boolean;
  /** Submitted value when checked. @default "on" */
  value?: string | number | readonly string[];
  /** Show a check or cross inside the track. @default false */
  withIcon?: boolean;
  /** Specify a custom label element for the switch. */
  "aria-labelledby"?: string;
  /** Specify aria-label for screen readers. This will override `aria-labelledby` prop. */
  "aria-label"?: string;
  /** Custom props for the underlying `<button>` element. */
  buttonProps?: Omit<
    ButtonProps,
    | "ref"
    | "aria-labelledby"
    | "aria-label"
    | "disabled"
    | "value"
    | "role"
    | "type"
    | "aria-checked"
    | "data-state"
    | "data-disabled"
  >;
  /**
   * Size. Pass `false` to remove the built-in size styles so they can be driven
   * responsively via `className` (see `switchClasses`). This also drops the
   * label's built-in typography.
   * @default "md"
   */
  size?: SwitchSizeVariants["size"];
};
