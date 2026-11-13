import type {
  RadioGroupLabelVariant,
  SizeVariant,
} from "./radioGroupConstruction";

/** Framework-independent properties of a radio group. */
export type RadioGroupOwnProps<Node, ChangeValue = string> = {
  /** Label for the radio group. Optionally, you can pass your own label element via `aria-labelledby`, or `aria-label` if no visible label is needed. */
  label?: Node;
  /**
   * `Text` variant used for the label.
   * @default "headingMD"
   */
  labelVariant?: RadioGroupLabelVariant;
  /** The value of the currently selected radio button in controlled mode, or `null` when no radio button has been selected yet. */
  value?: string;
  /** Initially selected value in uncontrolled mode. */
  defaultValue?: string;
  /** Event handler called when the value changes. */
  onChange?: (value: ChangeValue) => void;
  /** When `true`, prevents the user from interacting with the radio items. */
  disabled?: boolean;
  /** The name of the group. Required for `FormData`. */
  name?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: SizeVariant;
};
