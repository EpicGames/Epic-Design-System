import { cx } from "classix";
import {
  baseButtonConstruction,
  type BaseButtonRootVariants,
  type BaseButtonSize,
  type IconPosition,
} from "../base/Button/baseButtonConstruction";
import { buttonClass, type Variant } from "./Button.css";
import { cta } from "./variants/variantCTA.css";
import { solid } from "./variants/variantSolid.css";
import { outline } from "./variants/variantOutline.css";
import { ghost } from "./variants/variantGhost.css";
import { contrast } from "./variants/variantContrast.css";
import { critical } from "./variants/variantCritical.css";
import { criticalGhost } from "./variants/variantCriticalGhost.css";

export type { Variant, BaseButtonSize as ButtonSize, IconPosition };

export type ButtonRootVariants = BaseButtonRootVariants & {
  /** @default "cta" */
  variant?: Variant;
};

/**
 * `Button`'s own classes, without `base/Button`'s. `Button.tsx` cannot use
 * `buttonConstruction.root` at all: `iconPosition` is resolved inside
 * `base/Button` from `icon` and `children`, and `size={false}` opts out of
 * sizing entirely, so neither value exists at this layer.
 */
export const buttonOwnClasses = {
  root: buttonClass,
  variant: {
    cta,
    solid,
    outline,
    ghost,
    contrast,
    critical,
    criticalGhost,
  } satisfies Record<Variant, string>,
};

export interface ButtonConstruction {
  /**
   * Complete class string for the root `<button>` / `<a>` element, resolving the
   * `size × iconPosition="alone"` compound variants that control icon-only
   * `width` and `paddingInline`.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `buttonClasses` for selector-safe single class names.
   */
  root: (variants?: ButtonRootVariants) => string;
  /** The `<span>` wrapping the button's text. */
  label: string;
  /** The icon element. */
  icon: string;
  /** The loading indicator, rendered alongside (not instead of) the icon and label. */
  loadingIndicator: string;
}

/**
 * ## DOM requirements
 *
 * - The icon and label must be descendants of the root: their per-size
 *   dimensions and their `visibility: hidden` while loading come from
 *   descendant selectors on the root's size and loading classes.
 * - Rendered as a non-`<button>` element (`as="a"`), the element carries
 *   `data-polymorphic-component="true"`, no `type`, and `tabindex="-1"` when
 *   disabled.
 *
 * ## ARIA
 *
 * - `aria-label` is required when `iconPosition` is `"alone"` — there is no
 *   visible label.
 * - While loading, `aria-disabled="true"` is set and `aria-label` is replaced
 *   with the loading label.
 *
 * ## Runtime-set attributes
 *
 * - `disabled` (native `<button>` only) or `aria-disabled="true"`. Both drive the
 *   `not-allowed` cursor and the disabled opacity, and several variants key their
 *   hover and active rules off `:not([aria-disabled])`. Neither has a class
 *   equivalent, so the consumer must set one of them.
 *
 * ## Inline CSS custom properties
 *
 * None.
 *
 * ## Not covered
 *
 * `loadingIndicator` positions the spinner but does not describe it —
 * `IndicatorCircular` supplies its own markup and classes, and has no contract
 * in this change.
 */
export const buttonConstruction: ButtonConstruction = {
  root: (variants: ButtonRootVariants = {}) =>
    cx(
      baseButtonConstruction.root(variants),
      buttonOwnClasses.root,
      buttonOwnClasses.variant[variants.variant ?? "cta"]
    ),
  label: baseButtonConstruction.label,
  icon: baseButtonConstruction.icon,
  loadingIndicator: baseButtonConstruction.loadingIndicator,
};
