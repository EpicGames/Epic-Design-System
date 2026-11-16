import type { Variants } from "./textFieldConstruction";

/** Framework-independent TextField configuration. */
export type TextFieldOwnProps<Node> = {
  /** The label content. */
  label?: Node;
  /** Enable floating label behavior. */
  floatingLabel?: boolean;
  /**
   * Label to show when input is empty.
   * When the `mask` property is present, it uses the `placeholder` property as a mask placeholder.
   */
  placeholder?: string;
  /** The helper text content. */
  helperText?: Node;
  /** If `true`, the label is displayed as required and the input element is required. */
  required?: boolean;
  /**
   * The maximum number of characters allowed. Note that this counts the
   * characters, not the code units (unlike `.length`).
   */
  characterLimit?: number;
  /**
   * The error message to be displayed when the character limit is reached.
   */
  characterLimitError?: Node;
  /** Accessibility label for character counter, e.g. "characters left" as in "5 characters left". Use in conjunction with `characterLimit`. */
  charactersLeftLabel?: string;
  /** Accessibility label for character counter when the character limit is reached, e.g. "character limit exceeded". Use in conjunction with `characterLimit`. */
  charactersExceededLabel?: string;
  /** Show current count with limit (e.g., "0 / 50") instead of remaining count. */
  showCurrentCount?: boolean;
  /** Divider for character counter when showCurrentCount is true. @default "/" */
  characterLimitDivider?: string;
  /**
   * Display copy button. Overrides `endAdornment`.
   */
  copyable?: boolean;
  /**
   * Label for tooltip when copyable.
   */
  copyLabel?: string;
  /**
   * On copy label for tooltip when copyable.
   */
  copiedLabel?: string;
  /**
   * Reset interval in milliseconds for the copied state when copyable.
   * @default 3000
   */
  copyResetInterval?: number;
  /**
   * Error message for the component in error state.
   * The error message will be rendered in place of the helper text.
   * If `true`, the component is displayed in error state without a message.
   **/
  error?: Node;
  /** Disable. */
  disabled?: boolean;
  /** Name for the underlying `input` or `textarea` element. */
  name?: string;
  /**
   * Type for the native `<input>` or `<textarea>` under  the hood. If you want to use number values, use `valueAsNumber`.
   */
  type?: "text" | "password" | "email" | "tel" | "url" | "number";
  /**
   * Mask format string, or array of regexes/strings.
   * For more info, see [react-input-mask](https://github.com/sanniassin/react-input-mask?tab=readme-ov-file#mask).
   */
  mask?: string | Array<string | RegExp>;
  /** A non-editable text with symbols or abbreviations that help users enter the proper type of information. */
  prefix?: Node;
  /** Adds a clear button. This will override `endAdornment`. */
  clearable?: boolean;
  /** ARIA label for the clear button, e.g. "clear". */
  clearLabel?: string;
  /** Add start adornment. */
  startAdornment?: Node;
  /** Add end adornment. */
  endAdornment?: Node;
  /** Adds a button for showing/hiding the value, only used for password fields i.e. when `type` is set to `"password"`". This will override `endAdornment`. */
  showable?: boolean;
  /** Label for toggling value visibility when `showable` is set to true, e.g. "Show password". */
  showableLabel?: string;
  /** Make the field read-only. */
  readOnly?: boolean;
  /**
   * Whether the field is a grid with a subgrid row template to align field elements.
   * @default false
   */
  subgrid?: boolean;
  /**
   * Size. Pass `false` to remove the built-in size styles so they can be driven
   * responsively via `className` (see `textFieldClasses`). The field's own
   * children (clear button, helper text, visibility toggle) opt out with it.
   * @default "md"
   */
  size?: Variants["size"] | false;
};
