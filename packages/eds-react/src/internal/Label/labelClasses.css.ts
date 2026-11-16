import { asterisk, label } from "./Label.css";

export interface LabelClasses {
  /** The label element's own class. */
  root: string;
  /** The required-marker element's own classes. */
  asterisk: {
    root: string;
    color: {
      warning: string;
      secondary: string;
    };
  };
}

/**
 * Single class names for targeting the internal `Label` layer from a
 * consumer's own stylesheets.
 *
 * `Label` composes its root with `Text` classes. Use `labelConstruction`
 * internally when applying that complete class string.
 */
export const labelClasses: LabelClasses = {
  root: label,
  asterisk: {
    root: asterisk.classNames.base,
    color: asterisk.classNames.variants.color,
  },
};
