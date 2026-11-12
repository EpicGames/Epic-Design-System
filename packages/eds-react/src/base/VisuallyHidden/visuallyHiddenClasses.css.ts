import { visuallyHidden } from "./1-VisuallyHidden.css";

export interface VisuallyHiddenClasses {
  /** The class that keeps content in the accessibility tree while clipping it from visual rendering. */
  root: string;
}

/**
 * Single class name for targeting `VisuallyHidden` from a consumer's own
 * stylesheets. `root` has no variants, so this artifact carries the same
 * value as `visuallyHiddenConstruction.root`.
 */
export const visuallyHiddenClasses: VisuallyHiddenClasses = {
  root: visuallyHidden,
};
