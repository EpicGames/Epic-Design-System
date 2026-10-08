import { cx } from "classix";
import {
  textConstruction,
  type TextVariantType,
} from "../../Text/textConstruction";
import { asterisk, label, type AsteriskVariants } from "./Label.css";

export type { AsteriskVariants };

export type LabelRootVariants = {
  /** @default "uiSM" */
  variant?: TextVariantType;
};

export type LabelAsteriskVariants = {
  /** @default "warning" */
  color?: AsteriskVariants["color"];
};

/** `internal/Label`'s own classes, without `Text`'s. */
export const labelOwnClasses = {
  root: label,
  asterisk: ({ color = "warning" }: LabelAsteriskVariants = {}) =>
    asterisk({ color }),
};

/**
 * @internal
 *
 * Defaults mirror `Label`'s prop defaults, so a call site only needs to name the
 * props it would pass in JSX.
 */
export const labelConstruction = {
  root: ({ variant = "uiSM" }: LabelRootVariants = {}) =>
    cx(textConstruction.root({ variant }), labelOwnClasses.root),
  asterisk: labelOwnClasses.asterisk,
};
