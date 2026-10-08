import { cx } from "classix";
import { stackConstruction } from "../Stack/stackConstruction";
import { textConstruction } from "../Text/textConstruction";
// Radio's own stylesheet must be imported last, after the layers it
// composes, so its rules keep winning equal-specificity ties against
// `Text`'s — the `disabled` class's `color` overrides the `color` variant
// class that `label` and `description` compose from `textConstruction`.
// Rollup emits CSS side effects in module order, so moving this import
// changes the cascade.
import {
  radioRoot,
  radioContainer,
  control,
  indicator,
  labelWrapper,
  label,
  description,
  disabled,
  type SizeVariant,
} from "./Radio.css";

export type { SizeVariant };

export type RadioSizeVariants = {
  /** @default "md" */
  size?: SizeVariant;
};

export type RadioControlVariants = RadioSizeVariants & {
  /** Whether the control renders alongside a label. @default true */
  hasLabel?: boolean;
};

export type RadioTextVariants = RadioSizeVariants & {
  /** @default false */
  disabled?: boolean;
};

/**
 * `Radio`'s own classes, without those of `Stack` and `Text`. `Radio.tsx`
 * applies these rather than the construction's slots, because each of those
 * layers adds its own class at render time and would double it.
 */
export const radioOwnClasses = {
  root: ({ size = "md" }: RadioSizeVariants = {}) => radioRoot({ size }),
  container: radioContainer,
  control: ({ size = "md", hasLabel = true }: RadioControlVariants = {}) =>
    control({ size, hasLabel }),
  indicator,
  labelWrapper,
  label,
  description,
  disabled,
};

export interface RadioConstruction {
  /** Complete class string for the root wrapper element. */
  root: (variants?: RadioSizeVariants) => string;
  /**
   * Complete class string for the `<label>` row holding the control and its
   * text — present only when `label` is given.
   */
  labelWrapper: string;
  /** The element that centres the control within its bounding box. */
  container: string;
  /** Complete class string for the control `<button role="radio">`. */
  control: (variants?: RadioControlVariants) => string;
  /**
   * The dot shown inside `control` while checked. Absent from the DOM
   * otherwise — see the construction's "Runtime-set attributes" note.
   */
  indicator: string;
  /**
   * Complete class string for the column stack holding the label and, when
   * given, the description text — present only alongside `labelWrapper`.
   */
  textGroup: string;
  /** Complete class string for the label text element. */
  label: (variants?: RadioTextVariants) => string;
  /** Complete class string for the description text element. */
  description: (variants?: RadioTextVariants) => string;
  /**
   * The inline CSS custom properties `labelWrapper` and `textGroup` read for
   * their gap, as `var(--name)` references. To set one, assign the custom
   * property inside the reference: `var(--x)` → `style="--x: 16px"`.
   *
   * These are names only, never assigned values — `stackConstruction` and
   * every other composed-`Stack` construction re-export this same object, so
   * the names and shape must stay identical.
   */
  vars: typeof stackConstruction.vars;
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors. Use `radioClasses` for selector-safe
 * single class names.
 *
 * Defaults mirror `Radio`'s prop defaults, so a call site only needs to name
 * the props it would pass in JSX.
 *
 * ## DOM requirements
 *
 * - With a `label`, the tree is `root` → `labelWrapper` → (`container` →
 *   `control` → `indicator`), with `textGroup` as `labelWrapper`'s other
 *   child, holding the `label` text and, when given, the `description` text.
 *   Without a `label`, `container` is a direct child of `root`, and neither
 *   `labelWrapper` nor `textGroup` render at all.
 * - `container`'s and `label`'s size-keyed dimensions are descendant
 *   selectors off `root`'s size class, so both must be real descendants of
 *   `root`, not merely visually nearby.
 * - `indicator`'s size-keyed dimensions are a descendant selector off
 *   `control`'s size class, so `indicator` must be a child of `control`.
 * - `control`'s `hasLabel: false` selection carries the disabled-state
 *   opacity that, with a label, `labelWrapper`'s own `aria-disabled` selector
 *   applies to the whole row instead. Pass `hasLabel` to match which branch
 *   is rendered, not whether the consumer happens to have label text.
 *
 * ## ARIA
 *
 * - `control` carries `role="radio"` and `aria-checked` from Radix, plus
 *   whichever of `aria-labelledby`, `aria-label`, and `aria-describedby`
 *   `Radio`'s own props resolve to.
 * - With a label, `labelWrapper` carries `aria-disabled`, which drives its
 *   own dimming and `not-allowed` cursor — separate from `control`'s native
 *   `disabled` attribute.
 *
 * ## Runtime-set attributes
 *
 * - `data-state="checked" | "unchecked"` on `control`, from Radix. The
 *   indicator only exists in the DOM at all while checked — Radix mounts and
 *   unmounts it, rather than hiding it, so there is no `data-state` to read
 *   on it while absent.
 * - The native `disabled` attribute on `control`, for its own `disabled`
 *   selector's colours and cursor.
 * - `data-disabled="true" | "false"` on `indicator` — `Radio` sets this
 *   itself as a string, overriding Radix's own empty-string convention for
 *   the same attribute, and `indicator`'s own selector reads it as `'true'`.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.gap` on `labelWrapper`, set to the `8` dimension token, and on
 *   `textGroup`, set to the `4` dimension token.
 */
export const radioConstruction: RadioConstruction = {
  root: variants => radioOwnClasses.root(variants),
  labelWrapper: cx(
    stackConstruction.root({ align: "center", direction: "row" }),
    radioOwnClasses.labelWrapper
  ),
  container: radioOwnClasses.container,
  control: variants => radioOwnClasses.control(variants),
  indicator: radioOwnClasses.indicator,
  textGroup: stackConstruction.root({ direction: "column" }),
  label: ({ size = "md", disabled = false }: RadioTextVariants = {}) =>
    cx(
      textConstruction.root({ variant: size === "lg" ? "uiLG" : "uiMD" }),
      radioOwnClasses.label,
      disabled && radioOwnClasses.disabled
    ),
  description: ({ size = "md", disabled = false }: RadioTextVariants = {}) =>
    cx(
      textConstruction.root({ variant: size === "lg" ? "uiMD" : "uiSM" }),
      radioOwnClasses.description,
      disabled && radioOwnClasses.disabled
    ),
  vars: stackConstruction.vars,
};
