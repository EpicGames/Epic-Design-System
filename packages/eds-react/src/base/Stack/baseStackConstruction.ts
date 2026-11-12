import { stackClasses, type Variants } from "./1-stack.css";

export type { Variants };

export type BaseStackRootVariants = {
  /** @default "column" */
  direction?: Variants["direction"];
  /** @default "stretch" */
  align?: Variants["align"];
  /** @default "start" */
  justify?: Variants["justify"];
  /** @default false */
  noWrap?: Variants["noWrap"];
};

/**
 * @internal
 *
 * Defaults mirror `base/Stack`'s prop defaults, so a call site only needs to
 * name the props it would pass in JSX.
 */
export const baseStackConstruction = {
  root: ({
    direction = "column",
    align = "stretch",
    justify = "start",
    noWrap = false,
  }: BaseStackRootVariants = {}) =>
    stackClasses({ direction, align, justify, noWrap }),
};
