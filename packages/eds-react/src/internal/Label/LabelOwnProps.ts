import type { AsteriskVariants } from "./Label.css";

export type LabelOwnProps = {
  /** Displays a visual required marker after the label content. */
  required?: boolean;
  /**
   * Required marker color.
   * @default "warning"
   */
  asteriskColor?: AsteriskVariants["color"];
};
