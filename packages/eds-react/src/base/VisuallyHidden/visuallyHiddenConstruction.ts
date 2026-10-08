import { visuallyHidden } from "./1-VisuallyHidden.css";

/**
 * `VisuallyHidden`'s own classes. There is no layer beneath it to compose, so
 * `VisuallyHidden.tsx` applies this directly.
 */
export const visuallyHiddenOwnClasses = {
  root: visuallyHidden,
};

export interface VisuallyHiddenConstruction {
  /**
   * The class that keeps content in the accessibility tree while clipping it
   * from visual rendering. The style has no variants, so this is a plain
   * string rather than a callable.
   */
  root: string;
}

/**
 * ## DOM requirements
 *
 * None. `root` is a single flat class with no variants — apply it to
 * whichever host element renders the hidden content.
 *
 * ## ARIA
 *
 * None. The technique is purely visual clipping; it does not change the
 * element's role or add any ARIA attribute, which is what keeps the content
 * reachable by assistive technology while removed from sighted view.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * None.
 */
export const visuallyHiddenConstruction: VisuallyHiddenConstruction = {
  root: visuallyHiddenOwnClasses.root,
};
