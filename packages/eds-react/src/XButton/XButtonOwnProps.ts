import type { Variants } from "./xButtonConstruction";

export type XButtonOwnProps = Omit<Variants, "size"> & {
  disabled?: boolean;
  /**
   * Size. Pass `false` to remove the built-in size styles so they can be
   * driven responsively via `className`. The icon still renders, at the
   * default size's artwork, for you to scale.
   * @default "sm"
   */
  size?: Variants["size"] | false;
};
