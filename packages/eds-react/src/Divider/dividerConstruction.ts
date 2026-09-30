import { dividerClasses, type Variant } from "./Divider.css";

export type { Variant };

export type DividerRootVariants = {
  /** @default false */
  vertical?: boolean;
  /** @default "lowEmphasis" */
  variant?: Variant;
};

/**
 * `Divider`'s own classes. `Divider` composes no other layer, so these are
 * identical to `dividerConstruction`'s slots; `Divider.tsx` applies these
 * directly per the standing convention that `*OwnClasses` is what a
 * component's own render file uses.
 */
export const dividerOwnClasses = {
  root: ({
    vertical = false,
    variant = "lowEmphasis",
  }: DividerRootVariants = {}) => dividerClasses({ vertical, variant }),
};

export interface DividerConstruction {
  /**
   * Complete class string for the root element.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `dividerClasses` for selector-safe single class names.
   */
  root: (variants?: DividerRootVariants) => string;
}

/**
 * ## DOM requirements
 *
 * - `vertical: true` styles a `:before` pseudo-element on the root itself, so
 *   no additional child element is required to reproduce it.
 *
 * ## ARIA
 *
 * - Non-decorative dividers carry `role="separator"` on the root; decorative
 *   dividers omit `role` entirely, removing the element from the
 *   accessibility tree. This is not encoded in the class variants — the
 *   consumer sets `role` directly.
 * - Non-decorative, `vertical: true` dividers additionally carry
 *   `aria-orientation="vertical"`.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const dividerConstruction: DividerConstruction = {
  root: variants => dividerOwnClasses.root(variants),
};
