import { cx } from "classix";
import { baseFieldConstruction } from "../internal/BaseField/baseFieldConstruction";
import { labelConstruction } from "../internal/Label/labelConstruction";
import { stackConstruction } from "../Stack/stackConstruction";
import { textConstruction } from "../Text/textConstruction";
import { helperTextConstruction } from "../HelperText/helperTextConstruction";
import { characterCounterConstruction } from "./characterCounterConstruction";
import {
  root,
  field,
  input,
  prefix,
  startAdornment,
  endAdornment,
  mask,
  textAndLabelContainer,
  textContainer,
  floatingLabel,
  minusPlusContainer,
  type Variants,
  type FloatingLabelVariants,
} from "./TextField.css";

export type { Variants, FloatingLabelVariants };

export type TextFieldSizeVariants = {
  /**
   * Pass `false` to omit the built-in size styling, so it can be driven
   * responsively from your own stylesheet.
   * @default "md"
   */
  size?: Variants["size"] | false;
};

export type TextFieldRootVariants = {
  /**
   * Whether the field participates in a subgrid row template so sibling fields
   * align their label, field, and description rows.
   * @default false
   */
  subgrid?: boolean;
};

export type TextFieldFieldVariants = TextFieldSizeVariants & {
  /** @default false */
  readOnly?: boolean;
  /** @default false */
  floatingLabel?: boolean;
};

export type TextFieldInputVariants = TextFieldSizeVariants & {
  /** @default false */
  floatingLabel?: boolean;
};

export type TextFieldFloatingLabelVariants = TextFieldSizeVariants & {
  /**
   * `"center"` while the field is empty and unfocused, `"top"` once it holds a
   * value, is focused, or is masked.
   * @default "center"
   */
  position?: FloatingLabelVariants["position"];
};

export type TextFieldHelperTextVariants = {
  /**
   * Pass `false` to omit the built-in size styling, as an opted-out field does
   * for its own helper text.
   * @default "sm"
   */
  size?: "sm" | "md" | false;
  /** @default false */
  error?: boolean;
  /** @default false */
  disabled?: boolean;
};

export type TextFieldCharacterCounterVariants = {
  /** @default false */
  disabled?: boolean;
  /** Set when the value is over the character limit. @default false */
  exceeded?: boolean;
  /**
   * With a floating label the counter moves from `labelRow` down into
   * `helperTextRow`, which adds the description-row spacing.
   * @default false
   */
  floatingLabel?: boolean;
};

export type TextFieldMinusPlusVariants = {
  /** @default false */
  readOnly?: boolean;
};

/**
 * `TextField`'s own classes, without those of `internal/BaseField`,
 * `internal/Label`, `Stack`, `Text`, and `HelperText`. `TextField.tsx` applies
 * these rather than the construction's slots, because each of those layers adds
 * its own class at render time and would double it.
 */
export const textFieldOwnClasses = {
  root,
  field: ({
    size = "md",
    readOnly = false,
    floatingLabel: isFloating = false,
  }: TextFieldFieldVariants = {}) =>
    field({
      size: size === false ? undefined : size,
      readOnly,
      floatingLabel: isFloating,
    }),
  input: ({
    size = "md",
    floatingLabel: isFloating = false,
  }: TextFieldInputVariants = {}) =>
    input({
      size: size === false ? undefined : size,
      floatingLabel: isFloating,
    }),
  prefix,
  startAdornment,
  endAdornment,
  mask,
  textAndLabelContainer,
  textContainer,
  floatingLabel: ({
    size = "md",
    position = "center",
  }: TextFieldFloatingLabelVariants = {}) =>
    floatingLabel({ position, size: size === false ? undefined : size }),
  minusPlusContainer: ({ readOnly = false }: TextFieldMinusPlusVariants = {}) =>
    minusPlusContainer({ readOnly }),
};

export interface TextFieldConstruction {
  /** Complete class string for the root element. */
  root: (variants?: TextFieldRootVariants) => string;
  /** Complete class string for the label + character-counter row above the field. */
  labelRow: string;
  /** Complete class string for the label element inside `labelRow`. */
  label: string;
  /** The `*` appended to a required label. */
  labelAsterisk: string;
  /**
   * Complete class string for the field surface `<label>` element, resolving the
   * `floatingLabel × size` compound variants that control its radius, height, and
   * adornment padding, and carrying the reset styles composed into the recipe's
   * base.
   */
  field: (variants?: TextFieldFieldVariants) => string;
  /** The start adornment container. */
  startAdornment: string;
  /** Complete class string for the end adornment container. */
  endAdornment: string;
  /** Complete class string for the column holding the floating label and input row. */
  textAndLabelContainer: string;
  /** Complete class string for the floating label element. */
  floatingLabel: (variants?: TextFieldFloatingLabelVariants) => string;
  /** The `*` appended to a required floating label. */
  floatingLabelAsterisk: string;
  /** Complete class string for the row holding the prefix, mask, and input. */
  textContainer: string;
  /** Complete class string for the prefix text element. */
  prefix: string;
  /** Complete class string for the mask placeholder overlay. */
  mask: (variants?: TextFieldSizeVariants) => string;
  /**
   * Complete class string for the native `<input>` / `<textarea>`, carrying the
   * base and reset styles composed into the recipe's base.
   */
  input: (variants?: TextFieldInputVariants) => string;
  /** Complete class string for the minus/plus stepper container (`type="number"`). */
  minusPlusContainer: (variants?: TextFieldMinusPlusVariants) => string;
  /** Complete class string for the row below the field holding helper text and counter. */
  helperTextRow: string;
  /** Complete class string for the helper text element. */
  helperText: (variants?: TextFieldHelperTextVariants) => string;
  /** The flex wrapper inside the helper text, holding its icon and text. */
  helperTextContainer: string;
  /** The `<span>` wrapping the helper text's own text, inside `helperTextContainer`. */
  helperTextLabel: string;
  /** The warning icon shown inside the helper text in the error state. */
  helperTextErrorIcon: string;
  /** Complete class string for the character counter element. */
  characterCounter: (variants?: TextFieldCharacterCounterVariants) => string;
  /**
   * The inline CSS custom properties the `Stack`-backed rows read for their gap,
   * as `var(--name)` references. To set one, assign the custom property inside
   * the reference: `var(--x)` → `style="--x: 16px"`.
   *
   * `TextField` sets `gap` on `labelRow` (the `12` dimension token), on
   * `helperTextRow` (the `8` token), on `minusPlusContainer` (the `6` token), and
   * on `endAdornment` (the per-size horizontal input gap). `textAndLabelContainer`
   * and `textContainer` use `gap={0}`, so they carry no gap class and need no
   * value. Values are the consumer's to assign — the contract exports names only.
   */
  vars: typeof stackConstruction.vars;
}

/**
 * Callable slots return multi-class strings — apply them to `className`, never
 * use them as CSS selectors. Use `textFieldClasses` for selector-safe single
 * class names.
 *
 * ## Required DOM nesting
 *
 * The field element's rules are written with `:has()`, so they read the field's
 * real descendants. Neither a class nor an attribute substitutes:
 *
 * - `&:has(:is(input, textarea):focus-visible)` — the focus ring. The input must
 *   be a descendant of the field element, not a sibling.
 * - `&:has(:is(input, textarea):disabled)` — the disabled colours and cursor.
 * - `&:has(input)` — the field's fixed height. A field containing a `<textarea>`
 *   deliberately does not match, so it grows with its content.
 * - `&:has({startAdornment})`, `&:has({prefix})`, `&:has({endAdornment})` — the
 *   inline padding that makes room for an adornment. The adornment containers
 *   must be descendants of the field element for the padding to apply, and the
 *   input's own start padding keys off the same condition.
 * - `{prefix} ~ {input}` — the input's start padding when a prefix is present
 *   requires the prefix to be a **preceding sibling** of the input, both inside
 *   `textContainer`.
 * - `{mask}:has(~ :is(input, textarea):placeholder-shown)` — the mask hides
 *   itself, so it must also precede the input as a sibling.
 *
 * ## ARIA
 *
 * - The input carries `aria-labelledby` referencing the label and, when present,
 *   the prefix; `aria-describedby` referencing the helper text and character
 *   counter; and `aria-invalid`.
 * - The field element carries `aria-invalid` too — that is what colours its
 *   border in the error state.
 * - The floating label is a `<span>`, not a `<label>`, because it nests inside the
 *   field's `<label>`; it is wired up through `aria-labelledby` instead.
 *
 * ## Runtime-set attributes
 *
 * - `data-readonly="true"` and `data-disabled="true"` on the root, which drive the
 *   read-only and disabled opacity for the whole field, and the field's disabled
 *   colours via a descendant selector. Neither has a class equivalent.
 * - `aria-invalid="true"` on the field element for the error border.
 * - `disabled` on the input, for the disabled cursor and colours.
 * - `data-focus-within="true"` on the root as an alternative to `:focus-visible`
 *   for the focus ring, for consumers driving focus state themselves.
 *
 * ## Inline CSS custom properties
 *
 * See `vars`.
 *
 * ## Opting out of built-in sizing
 *
 * `size: false` drops the built-in size styling so you can drive it yourself.
 * It removes the `field`'s height, radius and adornment padding, the `input`'s
 * padding and type ramp, and the `floatingLabel`'s geometry — including the
 * `floatingLabel × size` combinations, which have no opted-out counterpart and
 * simply stop matching.
 *
 * The opt-out cascades into the children the field renders — the clear button,
 * the helper text, and the password-visibility toggle — so nothing inside an
 * opted-out field keeps built-in sizing. `helperText` drops its typography with
 * it, rather than leaving the `sm` ramp silently applied.
 *
 * Two size-derived values are assigned inline when sized, and are **not** written
 * when opted out, so your own stylesheet is free to win: the adornment icon
 * dimension and the end adornment's gap. An opted-out field also injects nothing
 * into the adornments you pass, leaving whatever props you set on them intact.
 *
 * Icons inside an opted-out field fall back to `Icon`'s own default dimension
 * rather than losing size entirely. Override it by targeting the relevant slot's
 * class from `textFieldClasses` — the dimension is applied through a class, so
 * an ordinary rule beats it without `!important`.
 */
export const textFieldConstruction: TextFieldConstruction = {
  root: ({ subgrid = false }: TextFieldRootVariants = {}) =>
    cx(
      textFieldOwnClasses.root,
      subgrid ? baseFieldConstruction.subgrid : baseFieldConstruction.flex
    ),
  labelRow: cx(
    stackConstruction.root({ direction: "row", noWrap: true }),
    baseFieldConstruction.labelRow()
  ),
  label: labelConstruction.root(),
  labelAsterisk: labelConstruction.asterisk(),
  field: variants => textFieldOwnClasses.field(variants),
  startAdornment: textFieldOwnClasses.startAdornment,
  endAdornment: cx(
    stackConstruction.root({ direction: "row", align: "center" }),
    textFieldOwnClasses.endAdornment
  ),
  textAndLabelContainer: cx(
    stackConstruction.root({
      direction: "column",
      justify: "center",
      gap: false,
    }),
    textFieldOwnClasses.textAndLabelContainer
  ),
  floatingLabel: ({
    size = "md",
    position = "center",
  }: TextFieldFloatingLabelVariants = {}) =>
    cx(
      labelConstruction.root({
        variant: position === "top" ? "uiSM" : "uiMD",
      }),
      textFieldOwnClasses.floatingLabel({ size, position })
    ),
  floatingLabelAsterisk: labelConstruction.asterisk({ color: "secondary" }),
  textContainer: cx(
    stackConstruction.root({
      direction: "row",
      align: "center",
      noWrap: true,
      gap: false,
    }),
    textFieldOwnClasses.textContainer
  ),
  prefix: cx(
    textConstruction.root({ variant: "uiMD", color: "secondary" }),
    textFieldOwnClasses.prefix
  ),
  mask: ({ size = "md" }: TextFieldSizeVariants = {}) =>
    cx(
      textConstruction.root({ variant: "uiMD", color: "secondary" }),
      textFieldOwnClasses.input({ size }),
      textFieldOwnClasses.mask
    ),
  input: variants => textFieldOwnClasses.input(variants),
  minusPlusContainer: variants =>
    cx(
      stackConstruction.root({ direction: "row", noWrap: true }),
      textFieldOwnClasses.minusPlusContainer(variants)
    ),
  helperTextRow: stackConstruction.root({ direction: "row" }),
  helperText: ({
    size = "sm",
    error,
    disabled,
  }: TextFieldHelperTextVariants = {}) =>
    cx(
      // The opt-out cascades: an opted-out field's helper text is opted out too.
      helperTextConstruction.root({ size, error, disabled }),
      baseFieldConstruction.descriptionRow
    ),
  helperTextContainer: helperTextConstruction.container,
  helperTextLabel: helperTextConstruction.label,
  helperTextErrorIcon: helperTextConstruction.errorIcon({ size: "sm" }),
  characterCounter: ({
    floatingLabel: isFloating = false,
    ...counter
  }: TextFieldCharacterCounterVariants = {}) =>
    cx(
      characterCounterConstruction.root(counter),
      isFloating && baseFieldConstruction.descriptionRow
    ),
  vars: stackConstruction.vars,
};
