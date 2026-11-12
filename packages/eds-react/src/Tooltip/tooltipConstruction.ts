import { content, arrow } from "./Tooltip.css";

/**
 * `Tooltip`'s own classes. `Tooltip.tsx` applies these rather than the
 * construction's slots directly, matching every other component's convention,
 * even though `Tooltip` composes no lower layer and the values are identical.
 */
export const tooltipOwnClasses = {
  content,
  arrow,
};

export interface TooltipConstruction {
  /**
   * Complete class string for the content element, which `Tooltip` renders
   * into a portal.
   */
  content: string;
  /** The arrow element pointing back at the trigger. */
  arrow: string;
}

/**
 * `Tooltip` composes no lower layer, so both slots are plain strings — apply
 * them to `className`, never use them as CSS selectors. Use `tooltipClasses`
 * for selector-safe single class names.
 *
 * ## DOM requirements
 *
 * - The arrow must be a descendant of the content element; the positioning
 *   library places it relative to that ancestor.
 * - The content element renders into a portal — `document.body` by default, or
 *   a consumer-supplied container — so it is not a descendant of the trigger,
 *   nor of the app's themed root, in the DOM tree. `Tooltip` re-applies the
 *   app's theme class directly to the content element for that reason; a
 *   consumer reproducing the tooltip outside a themed ancestor must do the
 *   same, or the tokens `content` and `arrow` read resolve to nothing.
 *
 * ## ARIA
 *
 * - The trigger carries `aria-describedby`, pointing at the `id` of an element
 *   with `role="tooltip"`. That element is a visually hidden duplicate of the
 *   content, nested inside the content element — the visible content element
 *   itself carries neither the `id` nor the role.
 *
 * ## Runtime-set attributes
 *
 * None. The positioning library also sets `data-state`, `data-side`, and
 * `data-align` on the content element, but neither `content` nor `arrow`
 * declares a selector keyed off any of them.
 *
 * ## Inline CSS custom properties
 *
 * None.
 *
 * ## Not covered
 *
 * The gap between the trigger and the content (`sideOffset`) and the arrow's
 * inset from the content's corners (`arrowPadding`) are plain JS pixel values
 * `Tooltip` passes to the positioning library's props, not CSS. They carry no
 * class or custom property, so a consumer using a different positioning engine
 * chooses its own offsets.
 */
export const tooltipConstruction: TooltipConstruction = {
  content: tooltipOwnClasses.content,
  arrow: tooltipOwnClasses.arrow,
};
