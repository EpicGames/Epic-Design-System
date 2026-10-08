import type { Variants } from "./Tag.css";

export type TagOwnProps<C> = {
  /** The icon to display in the tag. */
  icon?: C;
  /** The label to display in the tag. */
  label?: C;
  /**
   * The link hint to display in the tag.
   * Displayed only if `interactive` is `true`.
   */
  showLinkHint?: boolean;
  /**
   * Interactive tag.
   */
  interactive?: boolean;
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Color.
   * @default "neutral"
   */
  color?: Variants["color"];
  /**
   * Emphasis.
   * @default "low"
   */
  emphasis?: Variants["emphasis"];
};
