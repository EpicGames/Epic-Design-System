import {
  container as helperTextContainer,
  label as helperTextLabel,
} from "../HelperText/HelperText.css";
import { root, label, valueLabel } from "./ProgressIndicator.css";
import { circularIndicator } from "./IndicatorCircular.css";
import { linearIndicator } from "./IndicatorLinear.css";

export interface ProgressIndicatorClasses {
  /** The root element. */
  root: string;
  /** Variant classes, applied to the root element. */
  variant: {
    linear: string;
    circular: string;
  };
  /**
   * The row holding the label text and, for the linear variant, the value
   * text.
   *
   * This is `ProgressIndicator`'s own class only. The class `ProgressIndicator`
   * actually applies also carries the composed `internal/Label` class, which a
   * single class name cannot express. Use `progressIndicatorConstruction.label`
   * for the complete value.
   */
  label: string;
  /** The value text shown next to the label in the linear variant. */
  valueLabel: string;
  /** Applied to `valueLabel` in the error state. */
  valueLabelError: string;
  /** The root `<svg>` element of the circular variant. */
  circularRoot: string;
  /** The circular track ring. */
  circularTrack: string;
  /** The circular progress arc. */
  circularProgress: string;
  /** Applied to the circular progress arc while indeterminate. */
  circularIndeterminate: string;
  /** The linear track element. */
  linearTrack: string;
  /** The linear progress fill. */
  linearProgress: string;
  /** Applied to the linear progress fill in the error state. */
  linearProgressError: string;
  /** Applied to the linear progress fill while indeterminate. */
  linearIndeterminate: string;
  /**
   * `HelperText`'s own class for the flex wrapper holding its icon and text,
   * identical to the value `progressIndicatorConstruction.helperTextContainer`
   * uses directly.
   */
  helperTextContainer: string;
  /**
   * `HelperText`'s own class for the `<span>` wrapping the error message
   * text, identical to the value `progressIndicatorConstruction.helperTextLabel`
   * uses directly.
   */
  helperTextLabel: string;
}

const rootVariant = root.classNames.variants.variant;
const valueLabelVariants = valueLabel.classNames.variants;
const linearProgressVariants = linearIndicator.progress.classNames.variants;

/**
 * Single class names for targeting `ProgressIndicator` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the classes `ProgressIndicator` composes from `internal/Label`,
 * `HelperText`, and `internal/BaseField` — use `progressIndicatorConstruction`
 * instead.
 */
export const progressIndicatorClasses: ProgressIndicatorClasses = {
  root: root.classNames.base,
  variant: {
    linear: rootVariant.linear,
    circular: rootVariant.circular,
  },
  label,
  valueLabel: valueLabel.classNames.base,
  valueLabelError: valueLabelVariants.error.true,
  circularRoot: circularIndicator.root,
  circularTrack: circularIndicator.track,
  circularProgress: circularIndicator.progress,
  circularIndeterminate: circularIndicator.indeterminate,
  linearTrack: linearIndicator.track,
  linearProgress: linearIndicator.progress.classNames.base,
  linearProgressError: linearProgressVariants.error.true,
  linearIndeterminate: linearIndicator.indeterminate,
  helperTextContainer,
  helperTextLabel,
};
