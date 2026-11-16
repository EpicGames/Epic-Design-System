import {
  baseButtonClasses,
  icon,
  label,
  loadingIndicator,
  type Variants,
} from "./1-Button.css";

export type { Variants };

/** Resolved icon placement. `base/Button` derives this from `icon` and `children`. */
export type IconPosition = NonNullable<Variants["iconPosition"]>;

/** Size tiers, or `false` to opt out of built-in size styling. */
export type BaseButtonSize = NonNullable<Variants["size"]> | false;

export type BaseButtonRootVariants = {
  /** @default "md" */
  size?: BaseButtonSize;
  /** @default false */
  fullWidth?: boolean;
  /** @default "none" */
  iconPosition?: IconPosition;
  /** @default false */
  loading?: boolean;
};

/**
 * Complete class names for Button's reusable base layer. Apply callable root
 * values to `className`; use `buttonClasses` for selector-safe class names.
 */
export const baseButtonConstruction = {
  /**
   * Resolves the `size × iconPosition="alone"` compound variants that control
   * icon-only `width` and `paddingInline`. Returns `""` for `size: false`.
   */
  root: ({
    size = "md",
    fullWidth = false,
    iconPosition = "none",
    loading = false,
  }: BaseButtonRootVariants = {}) =>
    size === false
      ? ""
      : baseButtonClasses({ size, fullWidth, iconPosition, loading }),
  label,
  icon,
  loadingIndicator,
};
