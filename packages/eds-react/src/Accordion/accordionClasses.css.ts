import {
  root,
  contentWrapper,
  contentWrapperExpanded,
  contentInner,
  content,
  contentSlot,
  contentSlotExpanded,
  chevronIcon,
  chevronIconExpanded,
} from "../base/Accordion/1-Accordion.css";
import { headerText, headerButton as headerButtonStyle } from "./Accordion.css";

// `headerButton` composes `resetStyles`, so its exported value already holds
// multiple classes. Vanilla Extract's array composition always emits the
// local rule's own class first, so this is `headerButton`'s own class only.
const headerButton = headerButtonStyle.split(" ")[0];

// There is no `header` entry: `header` composes only `resetStyles` and adds
// no rules of its own, so Vanilla Extract prunes it to `resetStyles`'
// classes verbatim — there is no Accordion-specific class to extract. Use
// `accordionConstruction.header` for the heading element's complete value.

export interface AccordionClasses {
  /**
   * The `root` recipe's own base class only. The class `Accordion` actually
   * applies also carries `Stack`'s own class, the `size`/`variant`/`disabled`
   * variant classes, and the compound-variant class that sets border radius
   * for `size` × `variant: "solid"`, none of which a single class name can
   * express. Use `accordionConstruction.root()` for the complete value.
   */
  root: string;
  /** Every `size` key, in declaration order. */
  size: Record<"lg" | "md" | "sm", string>;
  /** Every `variant` key, in declaration order. */
  variant: Record<"ghost" | "solid", string>;
  /** Every `disabled` key. */
  disabled: Record<"true" | "false", string>;
  /** The header button's own class. */
  headerButton: string;
  /** The header title's own class. Compose with `Text`'s root class for the complete value; see `accordionConstruction.headerText`. */
  headerText: string;
  /** The grid wrapper that animates the content region's height. */
  contentWrapper: string;
  /** Applied to `contentWrapper` while expanded. */
  contentWrapperExpanded: string;
  /** Clips the content region during the height animation. */
  contentInner: string;
  /** The content region's own class. Compose with `Stack`'s root class for the complete value; see `accordionConstruction.content`. */
  content: string;
  /** Fades the content region in and out. */
  contentSlot: string;
  /** Applied to `contentSlot` while expanded. */
  contentSlotExpanded: string;
  /** The chevron icon's own class. Compose with `Icon`'s root class for the complete value; see `accordionConstruction.chevronIcon`. */
  chevronIcon: string;
  /** Applied to `chevronIcon` while expanded, for the rotate transform. */
  chevronIconExpanded: string;
}

/**
 * Single class names for targeting `Accordion` from a consumer's own
 * stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. For the resolved multi-class strings to apply to `className` —
 * including the classes `Accordion` composes from `base/Accordion`, `Stack`,
 * `Text`, and `Icon` — use `accordionConstruction` instead.
 */
export const accordionClasses: AccordionClasses = {
  root: root.classNames.base,
  size: {
    lg: root.classNames.variants.size.lg,
    md: root.classNames.variants.size.md,
    sm: root.classNames.variants.size.sm,
  },
  variant: {
    ghost: root.classNames.variants.variant.ghost,
    solid: root.classNames.variants.variant.solid,
  },
  disabled: {
    true: root.classNames.variants.disabled.true,
    false: root.classNames.variants.disabled.false,
  },
  headerButton,
  headerText,
  contentWrapper,
  contentWrapperExpanded,
  contentInner,
  content,
  contentSlot,
  contentSlotExpanded,
  chevronIcon,
  chevronIconExpanded,
};
