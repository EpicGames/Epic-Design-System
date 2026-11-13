import type { Variants } from "./linkConstruction";

export type LinkOwnProps<Node> = {
  /** Icon. */
  icon?: Node;
  /**
   * Open the link in a new tab. Use when linking to a different website, a document, etc.
   * External links should also specify `externalLabel` to indicate to the user that they open in a new tab.
   */
  external?: boolean;
  /**
   * Accessibility label for external links. Should be something like "opens in a new tab".
   * Will also be visually shown after the label text if the link doesn't have an icon (to indicate that it opens in a new tab).
   */
  externalLabel?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Control visited link color styling.
   * - `true`: Force show visited state (purple color)
   * - `false`: Force hide visited state
   * - `undefined`: Use default behavior (show for inline links, hide for standalone)
   * @default undefined
   */
  visitedLinkColor?: boolean;
  /**
   * Variant.
   * @default "primary"
   */
  variant?: Variants["variant"];
};
