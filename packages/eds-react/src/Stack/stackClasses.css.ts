import { stackClasses as baseStackClasses } from "../base/Stack/1-stack.css";
import { stackClasses as stackGapClasses } from "./Stack.css";

export interface StackClasses {
  /**
   * The root element's unconditional base class, `base/Stack`'s
   * `display: flex`. `Stack`'s own recipe has no base class of its own.
   */
  root: string;
  /**
   * Direction variant classes, applied to the root element. From
   * `base/Stack`, which has no published contract of its own.
   */
  direction: {
    column: string;
    row: string;
    "column-reverse": string;
    "row-reverse": string;
  };
  /**
   * Alignment variant classes, applied to the root element. From
   * `base/Stack`, which has no published contract of its own.
   */
  align: {
    start: string;
    center: string;
    end: string;
    baseline: string;
    stretch: string;
  };
  /**
   * Justify-content variant classes, applied to the root element. From
   * `base/Stack`, which has no published contract of its own.
   */
  justify: {
    start: string;
    center: string;
    end: string;
    baseline: string;
    "space-between": string;
    "space-around": string;
    "space-evenly": string;
    stretch: string;
  };
  /**
   * Wrap-behaviour variant classes, applied to the root element. From
   * `base/Stack`, which has no published contract of its own.
   */
  noWrap: {
    true: string;
    false: string;
  };
  /** Applied to the root element when a `gap` is set. */
  gap: string;
  /** Applied to the root element when a `rowGap` is set. */
  rowGap: string;
  /** Applied to the root element when a `columnGap` is set. */
  columnGap: string;
}

const baseVariants = baseStackClasses.classNames.variants;
const gapVariants = stackGapClasses.classNames.variants;

/**
 * Single class names for targeting `Stack` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. `direction`, `align`, `justify`, and `noWrap` are `base/Stack`'s
 * classes, surfaced here because `base/Stack` has no published contract of its
 * own; `gap`, `rowGap`, and `columnGap` are `Stack`'s own. For the resolved
 * multi-class string, use `stackConstruction.root()` instead.
 */
export const stackClasses: StackClasses = {
  root: baseStackClasses.classNames.base,
  direction: {
    column: baseVariants.direction.column,
    row: baseVariants.direction.row,
    "column-reverse": baseVariants.direction["column-reverse"],
    "row-reverse": baseVariants.direction["row-reverse"],
  },
  align: {
    start: baseVariants.align.start,
    center: baseVariants.align.center,
    end: baseVariants.align.end,
    baseline: baseVariants.align.baseline,
    stretch: baseVariants.align.stretch,
  },
  justify: {
    start: baseVariants.justify.start,
    center: baseVariants.justify.center,
    end: baseVariants.justify.end,
    baseline: baseVariants.justify.baseline,
    "space-between": baseVariants.justify["space-between"],
    "space-around": baseVariants.justify["space-around"],
    "space-evenly": baseVariants.justify["space-evenly"],
    stretch: baseVariants.justify.stretch,
  },
  noWrap: {
    true: baseVariants.noWrap.true,
    false: baseVariants.noWrap.false,
  },
  gap: gapVariants.gap.true,
  rowGap: gapVariants.rowGap.true,
  columnGap: gapVariants.columnGap.true,
};
