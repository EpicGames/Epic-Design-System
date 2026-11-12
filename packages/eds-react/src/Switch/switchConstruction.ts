import { cx } from "classix";
// Switch's own stylesheet must be imported before the layers it composes, so its
// rules keep winning equal-specificity ties against `Stack`'s — `labelWrapper`
// overrides Stack's `gap` and `display`. Rollup emits CSS side effects in module
// order, so moving this import changes the cascade.
// eslint-disable-next-line import/order
import {
  root,
  switchContainer,
  switchElement,
  thumb,
  checkIcon,
  xIcon,
  labelWrapper,
  label,
  type Variants,
} from "./Switch.css";
import { baseSwitchConstruction } from "../base/Switch/baseSwitchConstruction";
import { stackConstruction } from "../Stack/stackConstruction";
import { textConstruction } from "../Text/textConstruction";

export type { Variants };

export type SwitchSizeVariants = {
  /**
   * Pass `false` to omit the built-in size styling, so it can be driven
   * responsively from your own stylesheet.
   * @default "md"
   */
  size?: Variants["size"] | false;
};

export type SwitchRootVariants = SwitchSizeVariants & {
  /** Set when the switch renders without a label. @default false */
  noLabel?: boolean;
};

/**
 * `Switch`'s own classes, without those of `base/Switch`, `Stack`, and `Text`.
 * `Switch.tsx` applies these rather than the construction's slots, because each
 * of those layers adds its own class at render time and would double it.
 */
export const switchOwnClasses = {
  root: ({ size = "md", noLabel = false }: SwitchRootVariants = {}) =>
    root({ size: size === false ? undefined : size, noLabel }),
  labelWrapper,
  container: switchContainer,
  track: ({ size = "md" }: SwitchSizeVariants = {}) =>
    switchElement({ size: size === false ? undefined : size }),
  thumb,
  checkIcon,
  xIcon,
  label,
};

export interface SwitchConstruction {
  /** Complete class string for the root wrapper element. */
  root: (variants?: SwitchRootVariants) => string;
  /** Complete class string for the `<label>` row holding the switch and its label text. */
  labelWrapper: string;
  /** The element that centres the track within its bounding box. */
  container: string;
  /** Complete class string for the track `<button>`. */
  track: (variants?: SwitchSizeVariants) => string;
  /** Complete class string for the thumb. */
  thumb: string;
  /** The check icon, shown when checked and `withIcon` is set. */
  checkIcon: string;
  /** The cross icon, shown when unchecked and `withIcon` is set. */
  xIcon: string;
  /** Complete class string for the label text element. */
  label: (variants?: SwitchSizeVariants) => string;
  /**
   * The inline CSS custom properties the `labelWrapper` row reads for its gap, as
   * `var(--name)` references. To set one, assign the custom property inside the
   * reference: `var(--x)` → `style="--x: 16px"`.
   *
   * `Switch` assigns `gap` only, with the value of the `16` dimension token.
   * Values are the consumer's to assign — the contract exports names only.
   */
  vars: typeof stackConstruction.vars;
}

/**
 * Callable slots return multi-class strings — apply them to `className`, never
 * use them as CSS selectors. Use `switchClasses` for selector-safe single class
 * names.
 *
 * ## DOM requirements
 *
 * - The container, icons, and label are sized by descendant selectors on the
 *   root's size class, so each must be a real descendant of the root. The
 *   track's own size dimensions (`gap`/`height`/`width`) come from the `size`
 *   variant applied directly at the call site (`switchElement({size})`), not
 *   from a root-size-keyed descendant selector — but the track must still be
 *   a real descendant of the root, because its `noLabel` target-area
 *   `::after` rule keys off the root's `noLabel` class.
 * - The thumb must be a child of the track.
 * - Without a label the `container` element is a direct child of the root;
 *   with one, a `<label>` carrying `labelWrapper` sits between them.
 *
 * ## ARIA
 *
 * - The track carries `role="switch"` and `aria-checked`.
 * - `aria-labelledby` points at the label element when one is rendered (or at
 *   the consumer's own `aria-labelledby`, if given). Passing `aria-label`
 *   suppresses `aria-labelledby` outright, whether or not a visible label is
 *   also rendered — the track then carries only `aria-label`.
 * - The root carries `aria-disabled`, which drives the disabled label colour and
 *   the `not-allowed` cursor on the label row.
 *
 * ## Runtime-set attributes
 *
 * - `data-state="checked" | "unchecked"` on **both** the track and the thumb.
 *   `Switch` gets these from Radix. They drive the track's fill and border
 *   colour and its `flex-direction` — which is what moves the thumb — as well as
 *   the thumb's own colour. There is no class equivalent: the consumer must set
 *   the attribute on both elements and keep them in sync.
 * - `disabled` on the track, for its own disabled fill, cursor, and opacity,
 *   and — via `:disabled`-keyed descendant selectors — for the thumb's
 *   disabled colour when checked, and for the check/cross icon's disabled
 *   colour. Setting `disabled` on the track is therefore also required for a
 *   disabled+checked or disabled+`withIcon` switch to render its thumb and
 *   icon correctly. `aria-disabled="true"` on the root covers the label
 *   instead; the two are not interchangeable.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.gap` on the `labelWrapper` element. `Switch` sets it to the `16`
 *   dimension token.
 *
 * ## Opting out of built-in sizing
 *
 * `size: false` drops the built-in size styling so you can drive it yourself.
 * It removes more than the track's own dimensions, because most of `Switch`'s
 * sizing reaches its parts through descendant selectors on the root and track
 * size classes. With `size: false` you supply all of:
 *
 * - the `container`'s height and width,
 * - the `track`'s height and its gap between thumb and icon,
 * - the `thumb`'s width and height — it has none of its own, so a track sized
 *   without one leaves the thumb invisible,
 * - the `checkIcon` / `xIcon` dimensions,
 * - the `label`'s leading offset, **and its typography** — `label` composes no
 *   `Text` variant when opted out, rather than falling back to the `md` ramp.
 *   This is deliberate: a half-opt-out that kept `md` typography would look
 *   nearly right at one size and wrong at every other.
 *
 * The track keeps its structural styling, including `width: 100%`, so an
 * opted-out switch is unsized rather than collapsed. The check and cross glyphs
 * still render, at the default size's artwork, for you to scale.
 *
 * To reapply an EDS type ramp to an element you render yourself, use
 * `textConstruction.root({ variant })` from `@epicgames/eds-react/classes/Text` — it
 * carries the ramp's composed base (family, weight, antialiasing) that
 * hand-picked tokens or a single ramp class would miss.
 */
export const switchConstruction: SwitchConstruction = {
  root: variants => switchOwnClasses.root(variants),
  labelWrapper: cx(
    stackConstruction.root({ direction: "row", align: "center" }),
    switchOwnClasses.labelWrapper
  ),
  container: switchOwnClasses.container,
  track: variants =>
    cx(baseSwitchConstruction.root, switchOwnClasses.track(variants)),
  thumb: cx(baseSwitchConstruction.thumb, switchOwnClasses.thumb),
  checkIcon: switchOwnClasses.checkIcon,
  xIcon: switchOwnClasses.xIcon,
  label: ({ size = "md" }: SwitchSizeVariants = {}) =>
    cx(
      textConstruction.root({
        // Opting out drops the label's typography too, rather than silently
        // leaving the `md` ramp applied. `inherit` applies none.
        variant: size === false ? "inherit" : size === "lg" ? "uiLG" : "uiMD",
      }),
      switchOwnClasses.label
    ),
  vars: stackConstruction.vars,
};
