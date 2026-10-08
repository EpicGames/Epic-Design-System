import { iconWrapper } from "../base/Checkbox/1-Checkbox.css";
import {
  root,
  labelWrapper,
  checkboxContainer,
  checkbox,
  label,
  description,
  icon,
} from "./Checkbox.css";

export interface CheckboxClasses {
  /** The root wrapper element. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Applied to the root element when the checkbox has no label. */
  noLabel: string;
  /** The `<label>` row wrapping the checkbox and its label text. */
  labelWrapper: string;
  /** The element that centers the checkbox button within its bounding box. */
  checkboxContainer: string;
  /** Size variant classes, applied to the checkboxContainer element. */
  checkboxContainerSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /**
   * The checkbox `<button>` element.
   *
   * This is the `checkbox` recipe's **own** class only. The class `Checkbox`
   * actually applies also carries the reset styles composed into the
   * recipe's base, which a single class name cannot express and which would
   * be unusable as a selector if it did. Use `checkboxConstruction.checkbox()`
   * for the complete value.
   */
  checkbox: string;
  /** Size variant classes, applied to the checkbox element. */
  checkboxSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /** The Radix Indicator wrapping the checked or indeterminate icon. */
  iconWrapper: string;
  /** The check or dash icon, shown per `data-state`. */
  icon: string;
  /** The label text element. */
  label: string;
  /** The description text element. */
  description: string;
}

const rootVariants = root.classNames.variants;
const checkboxContainerSize = checkboxContainer.classNames.variants.size;
const checkboxSize = checkbox.classNames.variants.size;

/**
 * Single class names for targeting `Checkbox` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the classes `Checkbox` composes from `base/Checkbox`, `Stack`,
 * and `Text` — use `checkboxConstruction` instead.
 */
export const checkboxClasses: CheckboxClasses = {
  root: root.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
  noLabel: rootVariants.noLabel.true,
  labelWrapper,
  checkboxContainer: checkboxContainer.classNames.base,
  checkboxContainerSize: {
    lg: checkboxContainerSize.lg,
    md: checkboxContainerSize.md,
    sm: checkboxContainerSize.sm,
  },
  checkbox: checkbox.classNames.base,
  checkboxSize: {
    lg: checkboxSize.lg,
    md: checkboxSize.md,
    sm: checkboxSize.sm,
  },
  iconWrapper,
  icon,
  label,
  description,
};
