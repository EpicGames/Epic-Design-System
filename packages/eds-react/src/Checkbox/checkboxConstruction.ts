import { cx } from "classix";
import { baseCheckboxConstruction } from "../base/Checkbox/baseCheckboxConstruction";
import { stackConstruction } from "../Stack/stackConstruction";
import { textConstruction } from "../Text/textConstruction";
// `labelWrapper`'s `&&` selector doubles its specificity (0-2-0) against
// Stack's plain `display` rule (0-1-0), so it wins regardless of import
// order — unlike `Radio`/`RadioGroup`, there is no equal-specificity tie
// here for import order to settle, and the default (composed-before-sibling)
// `import/order` grouping is left as-is.
import {
  root,
  labelWrapper,
  checkboxContainer,
  checkbox,
  label,
  description,
  icon,
  type SizeVariant,
} from "./Checkbox.css";

export type { SizeVariant };

export type CheckboxSizeVariants = {
  /** @default "md" */
  size?: SizeVariant;
};

export type CheckboxRootVariants = CheckboxSizeVariants & {
  /** Set when the checkbox renders without a label. @default false */
  noLabel?: boolean;
};

/**
 * `Checkbox`'s own classes, without those of `base/Checkbox`, `Stack`, and
 * `Text`. `Checkbox.tsx` applies these rather than the construction's slots,
 * because each of those layers adds its own class at render time and would
 * double it.
 */
export const checkboxOwnClasses = {
  root: ({ size = "md", noLabel = false }: CheckboxRootVariants = {}) =>
    root({ size, noLabel }),
  labelWrapper,
  checkboxContainer: ({ size = "md" }: CheckboxSizeVariants = {}) =>
    checkboxContainer({ size }),
  checkbox: ({ size = "md" }: CheckboxSizeVariants = {}) => checkbox({ size }),
  label,
  description,
  icon,
};

export interface CheckboxConstruction {
  /** Complete class string for the root wrapper element. */
  root: (variants?: CheckboxRootVariants) => string;
  /** Complete class string for the `<label>` row holding the checkbox and its label text. */
  labelWrapper: string;
  /** Complete class string for the element that centers the checkbox button within its bounding box. */
  checkboxContainer: (variants?: CheckboxSizeVariants) => string;
  /**
   * Complete class string for the checkbox `<button>`, carrying the reset
   * styles composed into the recipe's base.
   */
  checkbox: (variants?: CheckboxSizeVariants) => string;
  /** The Radix Indicator wrapping the checked or indeterminate icon. */
  iconWrapper: string;
  /** The check or dash icon, shown per `data-state`. */
  icon: string;
  /** The column holding the label and description text. Rendered only with a label. */
  textStack: string;
  /** Complete class string for the label text element. */
  label: (variants?: CheckboxSizeVariants) => string;
  /** Complete class string for the description text element. Rendered only when a description is given. */
  description: (variants?: CheckboxSizeVariants) => string;
  /**
   * The inline CSS custom properties the `labelWrapper` row and `textStack`
   * column read for their gap, as `var(--name)` references. To set one,
   * assign the custom property inside the reference: `var(--x)` →
   * `style="--x: 16px"`.
   *
   * `Checkbox` assigns `gap` to the `8` dimension token on `labelWrapper` and
   * to the `4` dimension token on `textStack`. Values are the consumer's to
   * assign — the contract exports names only.
   */
  vars: typeof stackConstruction.vars;
}

/**
 * Callable slots return multi-class strings — apply them to `className`, never
 * use them as CSS selectors. Use `checkboxClasses` for selector-safe single
 * class names.
 *
 * ## DOM requirements
 *
 * - `label`, `description`, and `icon` are styled by descendant selectors
 *   keyed off `root`'s `size` class, and (along with `labelWrapper`) its
 *   `aria-disabled` attribute, so each must be a real descendant of `root`.
 * - `checkboxContainer`'s and `checkbox`'s own **size** dimensions come from
 *   the `size` variant applied directly at the call site
 *   (`checkboxContainer({size})` / `checkbox({size})`), not from a
 *   root-size-keyed descendant selector. They must still be real descendants
 *   of `root`, though: their `noLabel` hit-target tweak — `checkboxContainer`'s
 *   `position: relative`, `checkbox`'s `::after` — is a descendant selector
 *   keyed off `root`'s `noLabel` class.
 * - `labelWrapper` must be a **direct child** of `root` — its disabled cursor
 *   rule uses a child combinator.
 * - `iconWrapper` is a child of `checkbox`, wrapping whichever icon (`icon`)
 *   is currently shown.
 * - With a label, `checkboxContainer` and `textStack` are children of
 *   `labelWrapper`; `textStack` holds `label` followed by `description` when
 *   one is given. Without a label, `checkboxContainer` is a direct child of
 *   `root` and neither `labelWrapper` nor `textStack` is rendered.
 *
 * ## ARIA
 *
 * - `checkbox` carries `role="checkbox"`, `aria-checked`
 *   (`"true"` / `"false"` / `"mixed"` for indeterminate), and either
 *   `aria-labelledby` pointing at `label` or `aria-label`.
 * - `checkbox` carries `aria-describedby` pointing at `description` when one
 *   is present.
 * - `root` carries `aria-disabled`, which drives the disabled colour on
 *   `label`, `description`, and `icon`, and the `not-allowed` cursor on
 *   `labelWrapper`.
 *
 * ## Runtime-set attributes
 *
 * - `data-state="checked" | "unchecked" | "indeterminate"` on `checkbox`.
 *   `Checkbox` gets this from Radix. It drives the checkbox's fill and border
 *   colour — there is no class equivalent, so the consumer must set it
 *   directly, including the `"indeterminate"` state, which has no
 *   corresponding boolean prop.
 * - The native `disabled` attribute on `checkbox`, for its own disabled fill,
 *   cursor, border colour, and opacity, via an `&[disabled]` selector. Radix
 *   also sets `data-disabled=""` (an empty string, its own convention for the
 *   attribute) on the same element, but `Checkbox` never overrides that
 *   convention the way `Radio` does — contrast `Radio/radioConstruction.ts`'s
 *   `indicator`, which `Radio` itself sets to the literal string `"true"` /
 *   `"false"`. `aria-disabled="true"` on `root` covers `label`, `description`,
 *   and `icon` instead; the two are not interchangeable.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.gap` on `labelWrapper`, set by `Checkbox` to the `8` dimension token.
 * - `vars.gap` on `textStack`, set by `Checkbox` to the `4` dimension token.
 */
export const checkboxConstruction: CheckboxConstruction = {
  root: variants => checkboxOwnClasses.root(variants),
  labelWrapper: cx(
    stackConstruction.root({ direction: "row", align: "center" }),
    checkboxOwnClasses.labelWrapper
  ),
  checkboxContainer: variants => checkboxOwnClasses.checkboxContainer(variants),
  checkbox: variants => checkboxOwnClasses.checkbox(variants),
  iconWrapper: baseCheckboxConstruction.iconWrapper,
  icon: checkboxOwnClasses.icon,
  textStack: stackConstruction.root({ direction: "column" }),
  label: ({ size = "md" }: CheckboxSizeVariants = {}) =>
    cx(
      textConstruction.root({ variant: size === "lg" ? "uiLG" : "uiMD" }),
      checkboxOwnClasses.label
    ),
  description: ({ size = "md" }: CheckboxSizeVariants = {}) =>
    cx(
      textConstruction.root({ variant: size === "lg" ? "uiMD" : "uiSM" }),
      checkboxOwnClasses.description
    ),
  vars: stackConstruction.vars,
};
