import { cx } from "classix";
import {
  baseStackConstruction,
  type BaseStackRootVariants,
} from "../base/Stack/baseStackConstruction";
import {
  stackClasses,
  stackColumnGapVar,
  stackGapVar,
  stackRowGapVar,
} from "./Stack.css";

export type StackRootVariants = BaseStackRootVariants & {
  /**
   * Whether a `gap` is set. `Stack`'s `gap` prop defaults to the `16` dimension
   * token, so this defaults to `true`.
   */
  gap?: boolean;
  /** @default false */
  rowGap?: boolean;
  /** @default false */
  columnGap?: boolean;
};

/**
 * `Stack`'s own gap classes, without `base/Stack`'s layout classes. `Stack.tsx`
 * applies these rather than the construction's slots, because `base/Stack`
 * adds its own class at render time and would double it.
 */
export const stackOwnClasses = {
  root: ({
    gap = true,
    rowGap = false,
    columnGap = false,
  }: Pick<StackRootVariants, "gap" | "rowGap" | "columnGap"> = {}) =>
    stackClasses({ gap, rowGap, columnGap }),
};

export interface StackConstruction {
  /**
   * Complete class string for the root element, composing `base/Stack`'s
   * layout classes with `Stack`'s own gap classes.
   *
   * Returns a multi-class string — apply it to `className`, never use it as a
   * CSS selector. Use `stackClasses` for selector-safe single class names.
   */
  root: (variants?: StackRootVariants) => string;
  /**
   * The inline CSS custom properties the root element reads for its gap, as
   * `var(--name)` references. To set one, assign the custom property inside
   * the reference: `var(--x)` → `style="--x: 16px"`.
   *
   * These are names only, never assigned values — `switchConstruction` and
   * `textFieldConstruction` re-export this object, so the names and shape
   * must stay identical.
   */
  vars: {
    gap: typeof stackGapVar;
    rowGap: typeof stackRowGapVar;
    columnGap: typeof stackColumnGapVar;
  };
}

/**
 * ## DOM requirements
 *
 * None.
 *
 * ## ARIA
 *
 * None.
 *
 * ## Runtime-set attributes
 *
 * - The root's base class carries a `&[hidden]` rule overriding
 *   `display: flex` to `display: none`. Hiding a stack is done by setting the
 *   native `hidden` attribute; there is no class for it.
 *
 * ## Inline CSS custom properties
 *
 * See `vars`. `Stack` assigns whichever of `gap`, `rowGap`, and `columnGap`
 * its own props resolve to, using the corresponding dimension token.
 */
export const stackConstruction: StackConstruction = {
  root: ({ gap, rowGap, columnGap, ...layout }: StackRootVariants = {}) =>
    cx(
      baseStackConstruction.root(layout),
      stackOwnClasses.root({ gap, rowGap, columnGap })
    ),
  vars: {
    gap: stackGapVar,
    rowGap: stackRowGapVar,
    columnGap: stackColumnGapVar,
  },
};
