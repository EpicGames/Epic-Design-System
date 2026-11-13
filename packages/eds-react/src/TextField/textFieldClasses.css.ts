import { labelRow } from "../internal/BaseField/BaseField.css";
import {
  characterCounter,
  disabled,
  excessCharacters,
} from "./CharacterCounter.css";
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
} from "./TextField.css";

export interface TextFieldClasses {
  /** The root TextField element. */
  root: string;
  /**
   * The field surface element: the bordered box around the input.
   *
   * This is the `field` recipe's **own** class only. The class `TextField`
   * actually applies also carries the reset styles composed into the recipe's
   * base, which a single class name cannot express and which would be unusable
   * as a selector if it did. Use `textFieldConstruction.field()` for the
   * complete value.
   */
  field: string;
  /** Size variant classes, applied to the field element. */
  fieldSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /**
   * The native `<input>` / `<textarea>` element.
   *
   * As with `field`, this is the recipe's own class only, the applied value also
   * carries the base and reset styles composed into the recipe's base. Use
   * `textFieldConstruction.input()` for the complete value.
   */
  input: string;
  /** Size variant classes, applied to the input element. */
  inputSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /** The prefix text element. */
  prefix: string;
  /** The start adornment container. */
  startAdornment: string;
  /** The end adornment container. */
  endAdornment: string;
  /** The mask placeholder overlay. */
  mask: string;
  /** The column holding the floating label and the input row. */
  textAndLabelContainer: string;
  /** The row holding the prefix, mask, and input. */
  textContainer: string;
  /** The floating label element. */
  floatingLabel: string;
  /** The minus/plus stepper container, rendered for `type="number"`. */
  minusPlusContainer: string;
  /** The label row base class, composed with a layout variant. */
  labelRow: string;
  /** The label row variant for a label above the control. */
  labelRowBlock: string;
  /** Disabled presentation of the character counter. */
  characterCounterDisabled: string;
  /** Exceeded presentation of the enabled character counter. */
  characterCounterExceeded: string;
  /** The character counter element. */
  characterCounter: string;
}

const fieldSize = field.classNames.variants.size;
const inputSize = input.classNames.variants.size;

/**
 * Single class names for targeting `TextField` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS selector.
 * For the resolved multi-class strings to apply to `className`, including the
 * compound variants and the classes `TextField` composes from `internal/Label`,
 * `Stack`, `Text`, `HelperText`, and `internal/BaseField`, use
 * `textFieldConstruction` instead.
 */
export const textFieldClasses: TextFieldClasses = {
  root,
  field: field.classNames.base,
  fieldSize: {
    lg: fieldSize.lg,
    md: fieldSize.md,
    sm: fieldSize.sm,
  },
  input: input.classNames.base,
  inputSize: {
    lg: inputSize.lg,
    md: inputSize.md,
    sm: inputSize.sm,
  },
  prefix,
  startAdornment,
  endAdornment,
  mask,
  textAndLabelContainer,
  textContainer,
  floatingLabel: floatingLabel.classNames.base,
  minusPlusContainer: minusPlusContainer.classNames.base,
  characterCounter,
  labelRow: labelRow.classNames.base,
  labelRowBlock: labelRow.classNames.variants.inline.false,
  characterCounterDisabled: disabled,
  characterCounterExceeded: excessCharacters,
};
