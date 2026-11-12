import {
  radioRoot,
  radioContainer,
  control,
  indicator,
  labelWrapper,
  label,
  description,
  disabled,
} from "./Radio.css";

export interface RadioClasses {
  /** The root wrapper element. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** The element that centres the control within its bounding box. */
  container: string;
  /** The control element — the `<button role="radio">`. */
  control: string;
  /** Size variant classes, applied to the control element. */
  controlSize: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Applied to the control element when the radio has no label. */
  controlNoLabel: string;
  /**
   * The dot shown inside the control while checked. Absent from the DOM
   * otherwise — see `radioConstruction`'s "Runtime-set attributes" note.
   */
  indicator: string;
  /** The `<label>` row wrapping the control and its label text. */
  labelWrapper: string;
  /** The label text element. */
  label: string;
  /** The description text element. */
  description: string;
  /** Applied to `label` and `description` when the radio is disabled. */
  disabled: string;
}

const rootVariants = radioRoot.classNames.variants;
const controlVariants = control.classNames.variants;

/**
 * Single class names for targeting `Radio` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. There is no entry for the `textGroup` slot: `Radio` contributes
 * no class of its own there, so `radioConstruction.textGroup` is composed
 * entirely from `Stack`. For the resolved multi-class strings to apply to
 * `className` — including the classes `Radio` composes from `Stack` and
 * `Text` — use `radioConstruction` instead.
 */
export const radioClasses: RadioClasses = {
  root: radioRoot.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
  container: radioContainer,
  control: control.classNames.base,
  controlSize: {
    lg: controlVariants.size.lg,
    md: controlVariants.size.md,
    sm: controlVariants.size.sm,
  },
  controlNoLabel: controlVariants.hasLabel.false,
  indicator,
  labelWrapper,
  label,
  description,
  disabled,
};
