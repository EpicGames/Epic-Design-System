import { cx } from "classix";
import { solid, ghost } from "../Button/variants";
// `iconButtonClasses`'s `iconColor` variant must be emitted after `solid` /
// `ghost` so its `color` wins the equal-specificity tie against theirs —
// overriding the variant's default color is the whole point of `iconColor`.
import { iconButtonClasses, type Variants } from "./IconButton.css";
// This import must still follow the raw `./IconButton.css` module above it, so
// `iconButtonClasses` keeps winning that tie. Rollup emits CSS side effects in
// module order, so moving either import changes the cascade.
// eslint-disable-next-line import/order
import {
  baseButtonConstruction,
  type BaseButtonSize,
} from "../base/Button/baseButtonConstruction";

export type { Variants };

export type IconButtonVariant = "solid" | "ghost";

export type IconButtonRootVariants = {
  /** @default "md" */
  size?: BaseButtonSize;
  /** @default false */
  loading?: boolean;
  /** @default "primary" */
  iconColor?: NonNullable<Variants["iconColor"]>;
  /** @default false */
  round?: boolean;
  /** @default "solid" */
  variant?: IconButtonVariant;
};

/**
 * `IconButton`'s own classes, without `base/Button`'s. `IconButton.tsx`
 * applies these rather than the construction's `root`, because `base/Button`
 * adds its own class at render time and would double it.
 */
export const iconButtonOwnClasses = {
  root: ({
    iconColor = "primary",
    round = false,
    variant = "solid",
  }: Pick<IconButtonRootVariants, "iconColor" | "round" | "variant"> = {}) =>
    cx(
      iconButtonClasses({ iconColor, round }),
      variant === "solid" ? solid : ghost
    ),
};

export interface IconButtonConstruction {
  /**
   * Complete class string for the root `<button>` / `<a>` element, resolving
   * the icon-only `width` and `paddingInline` compound variant that
   * `base/Button` applies for every size.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `iconButtonClasses` for selector-safe single class
   * names.
   */
  root: (variants?: IconButtonRootVariants) => string;
  /** The icon element. */
  icon: string;
  /** The loading indicator, rendered alongside (not instead of) the icon. */
  loadingIndicator: string;
}

/**
 * ## DOM requirements
 *
 * - The icon must be a descendant of the root: its per-size dimensions and
 *   its `visibility: hidden` while loading come from descendant selectors on
 *   the root's size and loading classes.
 * - Rendered as a non-`<button>` element (`as="a"`), the element carries
 *   `data-polymorphic-component="true"`, no `type`, and `tabindex="-1"` when
 *   disabled.
 *
 * ## ARIA
 *
 * - An accessible name is required: `IconButton` renders only an icon, so
 *   there is no visible label to associate one with. `base/Button` accepts
 *   any of `aria-label`, `aria-labelledby`, `data-tooltip-trigger` (set by
 *   wrapping in a `Tooltip`), or `aria-hidden` — dev-warns otherwise.
 * - While loading, `aria-disabled="true"` is set and `aria-label` is replaced
 *   with the loading label.
 *
 * ## Runtime-set attributes
 *
 * - `disabled` (native `<button>` only) or `aria-disabled="true"`. Both drive
 *   the `not-allowed` cursor and the disabled opacity, and the `solid` /
 *   `ghost` variants key their hover and active rules off
 *   `:not([aria-disabled])`. Neither has a class equivalent, so the consumer
 *   must set one of them.
 *
 * ## Inline CSS custom properties
 *
 * None.
 *
 * ## Not covered
 *
 * `loadingIndicator` positions the spinner but does not describe it —
 * `IndicatorCircular` supplies its own markup and classes, and has no
 * contract in this change. There is no `label` slot: `IconButtonProps`
 * carries no `children`, so `base/Button` never applies its `label` class.
 */
export const iconButtonConstruction: IconButtonConstruction = {
  root: ({
    size,
    loading,
    iconColor,
    round,
    variant,
  }: IconButtonRootVariants = {}) =>
    cx(
      baseButtonConstruction.root({
        size,
        fullWidth: false,
        iconPosition: "alone",
        loading,
      }),
      iconButtonOwnClasses.root({ iconColor, round, variant })
    ),
  icon: baseButtonConstruction.icon,
  loadingIndicator: baseButtonConstruction.loadingIndicator,
};
