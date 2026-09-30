import { tabClasses as tabRecipe, icon as iconRecipe } from "./Tab.css";

export interface TabClasses {
  /** The root element — carries only `Tab`'s own recipe base class. */
  root: string;
  /** Size variant classes, applied to the root element. */
  size: {
    lg: string;
    md: string;
    sm: string;
  };
  /** Applied to the root element when this is the selected tab. */
  selected: string;
  /** Size variant classes, applied to the icon element. */
  icon: {
    lg: string;
    md: string;
    sm: string;
  };
}

const rootVariants = tabRecipe.classNames.variants;
const iconVariants = iconRecipe.classNames.variants;

/**
 * Single class names for targeting `Tab` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. `root` carries only `Tab`'s own recipe base class, not `Text`'s
 * typography class composed in at render time — for the resolved multi-class
 * string, use `tabConstruction` instead.
 */
export const tabClasses: TabClasses = {
  root: tabRecipe.classNames.base,
  size: {
    lg: rootVariants.size.lg,
    md: rootVariants.size.md,
    sm: rootVariants.size.sm,
  },
  selected: rootVariants.selected.true,
  icon: {
    lg: iconVariants.size.lg,
    md: iconVariants.size.md,
    sm: iconVariants.size.sm,
  },
};
