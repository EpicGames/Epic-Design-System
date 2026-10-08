import { cx } from "classix";
import {
  stackConstruction,
  type StackRootVariants,
} from "../Stack/stackConstruction";
import { textConstruction } from "../Text/textConstruction";
// RadioGroup's own stylesheet must be imported last, after `Stack`'s, so its
// coarse-pointer touch-target `gap` override keeps winning the equal-
// specificity tie against Stack's own `gap` variable rule on the same root
// element. Rollup emits CSS side effects in module order, so moving this
// import changes the cascade.
import { radioGroup, type SizeVariant } from "./RadioGroup.css";

export type { SizeVariant };

/**
 * The heading variants `RadioGroup`'s `labelVariant` prop accepts for its own
 * visible label — a subset of `Text`'s full variant list.
 */
export type RadioGroupLabelVariant =
  | "heading4XL"
  | "heading3XL"
  | "heading2XL"
  | "headingXL"
  | "headingLG"
  | "headingMD"
  | "headingSM";

export type RadioGroupSizeVariants = {
  /** @default "md" */
  size?: SizeVariant;
};

export type RadioGroupRootVariants = StackRootVariants & RadioGroupSizeVariants;

export type RadioGroupLabelVariants = {
  /** @default "headingMD" */
  labelVariant?: RadioGroupLabelVariant;
};

/**
 * `RadioGroup`'s own classes, without `Stack`'s. `RadioGroup.tsx` applies
 * these rather than the construction's slots, because `Stack` adds its own
 * class at render time and would double it.
 */
export const radioGroupOwnClasses = {
  root: ({ size = "md" }: RadioGroupSizeVariants = {}) => radioGroup({ size }),
};

export interface RadioGroupConstruction {
  /**
   * Complete class string for the root element — the `role="radiogroup"`
   * element, composing `Stack`'s layout classes with `RadioGroup`'s own
   * touch-target class. Accepts every axis `Stack` does (`direction`, `gap`,
   * `rowGap`, `columnGap`, `noWrap`, `align`, `justify`), because `RadioGroup`
   * forwards its own unrecognized props onto that `Stack` via Radix's
   * `asChild`.
   */
  root: (variants?: RadioGroupRootVariants) => string;
  /**
   * Complete class string for the visible label text element — present only
   * when `label` is given.
   */
  label: (variants?: RadioGroupLabelVariants) => string;
  /**
   * The inline CSS custom properties the root element reads for its gap, as
   * `var(--name)` references. To set one, assign the custom property inside
   * the reference: `var(--x)` → `style="--x: 16px"`.
   *
   * These are names only, never assigned values — `stackConstruction` and
   * every other composed-`Stack` construction re-export this same object, so
   * the names and shape must stay identical.
   */
  vars: typeof stackConstruction.vars;
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors. Use `radioGroupClasses` for
 * selector-safe single class names.
 *
 * Defaults mirror `RadioGroup`'s prop defaults, so a call site only needs to
 * name the props it would pass in JSX.
 *
 * ## DOM requirements
 *
 * - `label`, when given, is the root's first child, rendered before its
 *   `Radio` children.
 * - `size`'s variant classes on `root` carry no styles of their own —
 *   `RadioGroup`'s own layer only uses `size` to clone it onto each `Radio`
 *   child (see `radioConstruction`), not to style its own root.
 * - Reproducing a `Radio` child requires composing `radioConstruction`
 *   independently; `RadioGroup`'s own contract exposes no slot for it.
 *
 * ## ARIA
 *
 * - The root carries `role="radiogroup"`, plus whichever of `aria-label` and
 *   `aria-labelledby` the consumer passes through `RadioGroup`'s own props.
 * - Passing a visible `label` does **not** wire an `aria-labelledby`
 *   relationship to it automatically — unlike `Switch` and `TextField`, the
 *   label text element is given no `id`. A `label`-only group has no
 *   accessible name unless the consumer also supplies `aria-labelledby` or
 *   `aria-label` pointing at their own element.
 *
 * ## Runtime-set attributes
 *
 * None affect these classes. Radix sets `aria-required`, `aria-orientation`,
 * and `data-disabled` on the root, but no selector here is keyed to them.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.gap` on the root, set to the `20` dimension token by default, or to
 *   whichever value the consumer's own `gap` prop resolves to.
 */
export const radioGroupConstruction: RadioGroupConstruction = {
  root: ({ size, ...layout }: RadioGroupRootVariants = {}) =>
    cx(stackConstruction.root(layout), radioGroupOwnClasses.root({ size })),
  label: ({ labelVariant = "headingMD" }: RadioGroupLabelVariants = {}) =>
    textConstruction.root({ variant: labelVariant }),
  vars: stackConstruction.vars,
};
