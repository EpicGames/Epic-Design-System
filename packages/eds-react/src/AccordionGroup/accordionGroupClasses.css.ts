export type AccordionGroupClasses = Record<string, never>;

/**
 * `AccordionGroup` renders its root as a `Stack` and applies no class of its
 * own on top — every class the rendered root carries belongs to `Stack`, and
 * is already reachable through `stackClasses`. This object is therefore
 * empty; it exists only so `accordionGroupConstruction` counts as a
 * published contract. See `accordionGroupConstruction.root` for the root's
 * complete class string.
 */
export const accordionGroupClasses: AccordionGroupClasses = {};
