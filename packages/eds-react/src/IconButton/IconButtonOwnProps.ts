import type { IconButtonVariant, Variants } from "./iconButtonConstruction";

/** Framework-independent configuration shared by IconButton implementations. */
export type IconButtonOwnProps<Child> = {
  /**
   * The variant of the IconButton.
   * @default "solid"
   */
  variant?: IconButtonVariant;
  /** Icon. */
  icon: Child;
  /**
   * The color of the icon.
   * @default "primary"
   */
  iconColor?: Variants["iconColor"];
  /**
   * Whether the IconButton has a round shape.
   * @default false
   */
  round?: boolean;
  /** @internal Component name for logging purposes */
  _componentName?: string;
};
