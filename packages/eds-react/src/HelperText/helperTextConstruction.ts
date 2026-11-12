import { cx } from "classix";
import { iconConstruction } from "../Icon/iconConstruction";
import { textConstruction } from "../Text/textConstruction";
import {
  container,
  disabled as disabledClass,
  errorIcon,
  label,
  type Variants,
} from "./HelperText.css";

export type { Variants };

export type HelperTextSizeVariants = {
  /**
   * Pass `false` to omit the built-in size styling, including the typography,
   * so it can be driven responsively from your own stylesheet.
   * @default "sm"
   */
  size?: Variants["size"] | false;
};

export type HelperTextRootVariants = HelperTextSizeVariants & {
  /** @default false */
  error?: boolean;
  /** @default false */
  disabled?: boolean;
};

/** `HelperText`'s own classes, without `Text`'s. */
export const helperTextOwnClasses = {
  root: ({ disabled = false }: Pick<HelperTextRootVariants, "disabled"> = {}) =>
    cx(disabled && disabledClass),
  container,
  errorIcon: ({ size = "sm" }: HelperTextSizeVariants = {}) =>
    errorIcon({ size: size === false ? undefined : size }),
  label,
};

/**
 * @internal
 *
 * Defaults mirror `HelperText`'s prop defaults, so a call site only needs to
 * name the props it would pass in JSX.
 */
export const helperTextConstruction = {
  /** Every `size` key, in declaration order. */
  sizeKeys: Object.keys(errorIcon.classNames.variants.size) as NonNullable<
    Variants["size"]
  >[],
  root: ({
    size = "sm",
    error = false,
    disabled,
  }: HelperTextRootVariants = {}) =>
    cx(
      textConstruction.root({
        // Opting out drops the typography too; `inherit` applies none.
        variant: size === false ? "inherit" : size === "sm" ? "uiSM" : "uiMD",
        color: error ? "critical" : "secondary",
      }),
      helperTextOwnClasses.root({ disabled })
    ),
  container,
  errorIcon: (variants: HelperTextSizeVariants = {}) =>
    cx(iconConstruction.root(), helperTextOwnClasses.errorIcon(variants)),
  label,
};
