import { cx } from "classix";
import { labelConstruction } from "../internal/Label/labelConstruction";
import { helperTextConstruction } from "../HelperText/helperTextConstruction";
import { baseFieldConstruction } from "../internal/BaseField/baseFieldConstruction";
// `ProgressIndicator`'s own rules never set a property the composed
// `internal/Label` or `HelperText` rules also set on the same element —
// `label` only adds layout (display/gap/minHeight) on top of Label's
// typography, and `helperText` only adds `descriptionRow`'s subgrid-scoped
// margin (inert here, since this component never renders inside a
// `BaseField` subgrid) on top of HelperText's typography. So, unlike
// `Switch`, which reorders its import to keep an equal-specificity tie
// against `Stack` resolved in its own favour, there is no such tie here for
// import order to settle, and the default (composed-before-sibling)
// `import/order` grouping is left as-is.
import {
  root,
  label,
  valueLabel,
  type Variants,
} from "./ProgressIndicator.css";
import { circularIndicator } from "./IndicatorCircular.css";
import { linearIndicator } from "./IndicatorLinear.css";

export type { Variants };

export type ProgressIndicatorRootVariants = {
  /** @default "linear" */
  variant?: Variants["variant"];
};

export type ProgressIndicatorErrorVariants = {
  /** @default false */
  error?: boolean;
};

export type ProgressIndicatorIndeterminateVariants = {
  /** Set when `value` is `undefined`. @default false */
  indeterminate?: boolean;
};

export type ProgressIndicatorLinearProgressVariants =
  ProgressIndicatorErrorVariants & ProgressIndicatorIndeterminateVariants;

/**
 * `ProgressIndicator`'s own classes, without those of `internal/Label`,
 * `HelperText`, and `internal/BaseField`. `ProgressIndicator.tsx`,
 * `IndicatorCircular.tsx`, and `IndicatorLinear.tsx` apply these rather than
 * the construction's slots, because each of those layers adds its own class
 * at render time and would double it.
 */
export const progressIndicatorOwnClasses = {
  root: ({ variant = "linear" }: ProgressIndicatorRootVariants = {}) =>
    root({ variant }),
  label,
  valueLabel: ({ error = false }: ProgressIndicatorErrorVariants = {}) =>
    valueLabel({ error }),
  circularRoot: circularIndicator.root,
  circularTrack: circularIndicator.track,
  circularProgress: circularIndicator.progress,
  circularIndeterminate: circularIndicator.indeterminate,
  linearTrack: linearIndicator.track,
  linearProgress: ({ error = false }: ProgressIndicatorErrorVariants = {}) =>
    linearIndicator.progress({ error }),
  linearIndeterminate: linearIndicator.indeterminate,
};

export interface ProgressIndicatorConstruction {
  /** Complete class string for the root element. */
  root: (variants?: ProgressIndicatorRootVariants) => string;
  /** Complete class string for the row holding the label text and, for the linear variant, the value text. */
  label: string;
  /** Complete class string for the value text shown next to the label in the linear variant. */
  valueLabel: (variants?: ProgressIndicatorErrorVariants) => string;
  /** Complete class string for the error message row (an `internal/BaseField`-aware `HelperText`), rendered below a linear track. */
  helperText: string;
  /** The flex wrapper inside `helperText`, holding its icon and text. */
  helperTextContainer: string;
  /** The `<span>` wrapping the error message text, inside `helperTextContainer`. */
  helperTextLabel: string;
  /** The warning icon shown inside `helperText`. */
  helperTextErrorIcon: string;
  /** The root `<svg>` element of the circular variant. */
  circularRoot: string;
  /** The circular track ring. */
  circularTrack: string;
  /** Complete class string for the circular progress arc. */
  circularProgress: (
    variants?: ProgressIndicatorIndeterminateVariants
  ) => string;
  /** The linear track element. */
  linearTrack: string;
  /** Complete class string for the linear progress fill. */
  linearProgress: (
    variants?: ProgressIndicatorLinearProgressVariants
  ) => string;
}

/**
 * Callable slots return multi-class strings — apply them to `className`, never
 * use them as CSS selectors. Use `progressIndicatorClasses` for selector-safe
 * single class names.
 *
 * ## DOM requirements
 *
 * - `label`, the indicator (`circularRoot` or `linearTrack`), and `helperText`
 *   are siblings under `root`; `labelPosition` controls whether the indicator
 *   renders before or after `label`, and `helperText` always renders last.
 * - Inside `circularRoot`, `circularTrack` and the progress circle must be, in
 *   that order, direct `<circle>` children — the progress circle paints over
 *   the track and relies on being the later sibling.
 * - The linear progress fill must be a child of `linearTrack` — `linearTrack`
 *   clips it with `overflow: hidden` and its width is a percentage of
 *   `linearTrack`'s own width.
 * - `helperTextErrorIcon`, when present, must precede `helperTextLabel` inside
 *   `helperTextContainer`.
 *
 * ## ARIA
 *
 * - The indicator element (`circularRoot`'s `<svg>` for the circular variant,
 *   `linearTrack`'s `<div>` for the linear variant) carries `role`
 *   (`"progressbar"` or `"meter"`), `aria-valuemin`, `aria-valuemax`, and
 *   `aria-valuenow`. The three are set or omitted together — an indeterminate
 *   indicator (`value` is `undefined`) omits all three rather than only
 *   `aria-valuenow`.
 * - The indicator carries `aria-labelledby` pointing at `label`, or
 *   `aria-label`, and `aria-valuetext` when given.
 * - The indicator carries `aria-describedby`, joining `helperText`'s `id`
 *   when an error is present with any consumer-supplied `aria-describedby`.
 *   The attribute is always present in the DOM, even as an empty string when
 *   neither applies — it is never omitted.
 *
 * ## Runtime-set attributes
 *
 * - `stroke-dasharray` and `stroke-dashoffset` on the circular progress
 *   circle, computed from `value` and `max` (or a fixed placeholder while
 *   indeterminate). These are SVG presentation attributes, not a class or a
 *   custom property — there is no static hook for the sweep angle, so a
 *   consumer reproducing the arc from classes alone gets a fixed placeholder
 *   sweep and must compute and set both attributes themselves.
 * - An inline `width` style on the linear progress fill, computed from
 *   `value` and `max` as a percentage, omitted entirely while indeterminate
 *   (the indeterminate animation drives its position instead). Same
 *   reasoning as the circular sweep — no class or custom property expresses
 *   it.
 *
 * ## Inline CSS custom properties
 *
 * None. The sweep and fill are runtime-computed presentation attributes and
 * an inline `width` style, not custom properties — see Runtime-set
 * attributes.
 */
export const progressIndicatorConstruction: ProgressIndicatorConstruction = {
  root: variants => progressIndicatorOwnClasses.root(variants),
  label: cx(
    labelConstruction.root({ variant: "uiMD" }),
    progressIndicatorOwnClasses.label
  ),
  valueLabel: variants => progressIndicatorOwnClasses.valueLabel(variants),
  helperText: cx(
    helperTextConstruction.root({ size: "sm", error: true }),
    baseFieldConstruction.descriptionRow
  ),
  helperTextContainer: helperTextConstruction.container,
  helperTextLabel: helperTextConstruction.label,
  helperTextErrorIcon: helperTextConstruction.errorIcon({ size: "sm" }),
  circularRoot: progressIndicatorOwnClasses.circularRoot,
  circularTrack: progressIndicatorOwnClasses.circularTrack,
  circularProgress: ({
    indeterminate = false,
  }: ProgressIndicatorIndeterminateVariants = {}) =>
    cx(
      progressIndicatorOwnClasses.circularProgress,
      indeterminate && progressIndicatorOwnClasses.circularIndeterminate
    ),
  linearTrack: progressIndicatorOwnClasses.linearTrack,
  linearProgress: ({
    error = false,
    indeterminate = false,
  }: ProgressIndicatorLinearProgressVariants = {}) =>
    cx(
      progressIndicatorOwnClasses.linearProgress({ error }),
      indeterminate && progressIndicatorOwnClasses.linearIndeterminate
    ),
};
