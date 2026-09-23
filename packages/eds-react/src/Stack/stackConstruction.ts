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

/** `Stack`'s own gap classes, without `base/Stack`'s layout classes. */
export const stackOwnClasses = {
  root: ({
    gap = true,
    rowGap = false,
    columnGap = false,
  }: Pick<StackRootVariants, "gap" | "rowGap" | "columnGap"> = {}) =>
    stackClasses({ gap, rowGap, columnGap }),
};

/**
 * @internal
 *
 * Defaults mirror `Stack`'s prop defaults, so a call site only needs to name
 * the props it would pass in JSX.
 */
export const stackConstruction = {
  root: ({ gap, rowGap, columnGap, ...layout }: StackRootVariants = {}) =>
    cx(
      baseStackConstruction.root(layout),
      stackOwnClasses.root({ gap, rowGap, columnGap })
    ),
  /**
   * The inline CSS custom properties the gap classes read, as `var(--name)`
   * references. To set one, assign the custom property inside the reference:
   * `var(--x)` → `style="--x: 16px"`.
   */
  vars: {
    gap: stackGapVar,
    rowGap: stackRowGapVar,
    columnGap: stackColumnGapVar,
  },
};
