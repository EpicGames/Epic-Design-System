import type { Variants } from "./searchInputConstruction";

export type SearchInputOwnProps<
  Event = undefined,
  InputProps = never,
  ClearButtonProps = never,
> = {
  /** ARIA label for the clear button, e.g. "clear". */
  clearLabel?: string;
  /** Label used as placeholder when input is empty. */
  label: string;
  /** Current value of the search input in controlled mode. */
  value?: string;
  /** Initial value when component is uncontrolled. */
  defaultValue?: string;
  /** Native props for the underlying `input` element. Use with caution as modifying these might break the `SearchInput` implementation. */
  inputProps?: InputProps;
  /** Change event handler. */
  onChange?: (value: string, event?: Event) => void;
  /**
   * Clear event handler. This is called when the clear button is pressed.
   * If this prop is used, `onChange` is not called when clearing with clear button.
   */
  onClear?: () => void;
  /**
   * Props for the underlying clear button, such as `data-*` attributes, a ref,
   * or focus and navigation event handlers. SearchInput's own clear-button
   * behavior, styling, disabled state, size, variant, and accessible name take precedence.
   * `className`, `disabled`, `variant`, `size`, `aria-label`, and `onClick` cannot be overridden through this prop.
   */
  clearButtonProps?: ClearButtonProps;
  /** Disabled state. */
  disabled?: boolean;
  /** Makes the field required. */
  required?: boolean;
  /** `name` prop passed to underlying `<input>` element for using with forms. */
  name?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Variant.
   * @default "highEmphasis"
   */
  variant?: Variants["variant"];
};
