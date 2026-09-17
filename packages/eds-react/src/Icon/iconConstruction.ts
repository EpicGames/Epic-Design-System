import { iconClasses, iconSizeVar, type Color } from "./Icon.css";

export type { Color };

export type IconRootVariants = {
  /** @default "inherit" — no colour class is applied. */
  color?: Color;
};

/** @internal */
export const iconConstruction = {
  /** Every `color` key, in declaration order. */
  colorKeys: Object.keys(iconClasses.classNames.variants.color) as Color[],
  root: ({ color }: IconRootVariants = {}) => iconClasses({ color }),
  /**
   * The icon's size, as a `var(--name)` reference. Both `width` and `height` read
   * it. Defaults to the `24` dimension token; every EDS component that renders an
   * icon at a non-default size assigns it inline.
   */
  vars: { size: iconSizeVar },
};
