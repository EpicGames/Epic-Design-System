import type { Variants } from "./Counter.css";

/**
 * Maps Counter sizes to their stable badge widths in pixels for default
 * child-relative positioning. Native Counter implementations consume this
 * semantic contract to reproduce the stable React positioning behavior. The
 * map is frozen and must not be mutated.
 */
export const CounterSizeMap: Readonly<
  Record<NonNullable<Variants["size"]>, number>
> = Object.freeze({
  lg: 24,
  md: 20,
  sm: 16,
});
