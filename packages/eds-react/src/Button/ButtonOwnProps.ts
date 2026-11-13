import type { BaseButtonSize } from "../base/Button/baseButtonConstruction";
import type { Variant } from "./buttonConstruction";

/** Framework-independent configuration shared by Button implementations. */
export type ButtonOwnProps<Child> = {
  /**
   * Button variant.
   * @default "cta"
   */
  variant?: Variant;
  /**
   * Size. Set to `false` to opt out of built-in size styling for custom responsive sizing.
   * @default "md"
   */
  size?: BaseButtonSize;
  /** Icon element to render. */
  icon?: Child;
  /**
   * Position of the icon relative to the label.
   * @default "start"
   */
  iconPosition?: "start" | "end";
  /**
   * Whether the button stretches to fill its container.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Whether the button is in a loading state.
   * @default false
   */
  loading?: boolean;
  /** Accessible label to announce while loading. */
  loadingLabel?: string;
};
