import { stackConstruction } from "../Stack/stackConstruction";

export type AccordionGroupRootVariants = {
  /**
   * Whether a `gap` is set. `AccordionGroup` resolves this to `true` when
   * `variant` is `"solid"` (the default) and `false` for `"ghost"`, unless
   * its own `gap` prop overrides it.
   * @default true
   */
  gap?: boolean;
};

/**
 * `AccordionGroup` has no classes of its own — it renders as a `Stack` with
 * no additional class layered on top, so this object is empty. See
 * `accordionGroupConstruction`'s JSDoc for what to use instead.
 */
export const accordionGroupOwnClasses = {};

export interface AccordionGroupConstruction {
  /**
   * Complete class string for the root element, composed entirely from
   * `Stack` — `AccordionGroup` adds no class of its own here. See
   * `@epicgames/eds-react/classes/Stack`.
   */
  root: (variants?: AccordionGroupRootVariants) => string;
  /**
   * The inline CSS custom property the root element reads for its gap, as a
   * `var(--name)` reference. `AccordionGroup` assigns it the `16` dimension
   * token when `variant` is `"solid"` (the default), or leaves it unset for
   * `"ghost"` — a consumer-supplied `gap` prop always wins. Values are the
   * consumer's to assign — the contract exports the name only.
   */
  vars: { gap: typeof stackConstruction.vars.gap };
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors. `accordionGroupClasses` has no entry for
 * `root`: it composes entirely from `Stack`, so `stackClasses` is the
 * selector-safe source for it.
 *
 * ## DOM requirements
 *
 * None beyond the root being a `Stack` holding each `Accordion` child
 * directly, cloned with `size`, `variant`, and `disabled` propagated from
 * `AccordionGroup`'s own props when given.
 *
 * ## ARIA
 *
 * None.
 *
 * ## Runtime-set attributes
 *
 * None.
 *
 * ## Inline CSS custom properties
 *
 * See `vars`.
 */
export const accordionGroupConstruction: AccordionGroupConstruction = {
  root: ({ gap = true }: AccordionGroupRootVariants = {}) =>
    stackConstruction.root({ gap }),
  vars: { gap: stackConstruction.vars.gap },
};
