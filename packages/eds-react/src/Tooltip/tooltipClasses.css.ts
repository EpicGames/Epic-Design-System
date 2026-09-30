import { content, arrow } from "./Tooltip.css";

export interface TooltipClasses {
  /**
   * The content element.
   *
   * This is `content`'s own class only. `Tooltip` also applies the typography
   * classes composed into it, which a single class name cannot express and
   * which would be unusable as a selector if it did. Use
   * `tooltipConstruction.content` for the complete value.
   */
  content: string;
  /** The arrow element pointing back at the trigger. */
  arrow: string;
}

// `content` composes the `uiSM` text style, so its exported value already
// holds multiple classes. Vanilla Extract's array composition always emits the
// local rule's own class first, so this is `content`'s own class only.
const contentOwnClass = content.split(" ")[0];

/**
 * Single class names for targeting `Tooltip` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class string — including the typography
 * classes composed into `content` — use `tooltipConstruction` instead.
 */
export const tooltipClasses: TooltipClasses = {
  content: contentOwnClass,
  arrow,
};
