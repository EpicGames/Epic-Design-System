import {
  root,
  contentText,
  contentWrapper,
  contentWrapperExpanded,
  contentInner,
  content,
  contentSlot,
  contentSlotExpanded,
  chevronIcon,
  chevronIconExpanded,
  type Variants,
} from "./1-Accordion.css";

export type { Variants };

export type BaseAccordionRootVariants = {
  /** @default "md" */
  size?: Variants["size"];
  /** @default "solid" */
  variant?: Variants["variant"];
  /** @default false */
  disabled?: boolean;
};

/**
 * @internal
 *
 * `base/Accordion`'s own classes, without `Stack`'s — `base/Accordion.tsx`
 * renders its root as a `Stack` with `gap={0}`, which adds its own class at
 * render time and would double it. Defaults mirror `base/Accordion`'s prop
 * defaults, so a call site only needs to name the props it would pass in
 * JSX.
 */
export const baseAccordionConstruction = {
  root: ({
    size = "md",
    variant = "solid",
    disabled = false,
  }: BaseAccordionRootVariants = {}) => root({ size, variant, disabled }),
  /** Long-form text within the content region. Unused by `Accordion`; kept for parity with this module's other exports. */
  contentText,
  /** The grid wrapper that animates the content region's height. */
  contentWrapper,
  /** Applied to `contentWrapper` while expanded. */
  contentWrapperExpanded,
  /** Clips the content region during the height animation, and carries the native `inert` attribute while collapsed. */
  contentInner,
  /** The content region's padding. Sized by descendant selectors keyed on the root's `size` class — takes no variant argument of its own. */
  content,
  /** Fades the content region in and out. */
  contentSlot,
  /** Applied to `contentSlot` while expanded. */
  contentSlotExpanded,
  /** The chevron icon, before `Accordion`'s own `Icon` colour class is composed on top. */
  chevronIcon,
  /** Applied to `chevronIcon` while expanded, for the rotate transform. */
  chevronIconExpanded,
};
