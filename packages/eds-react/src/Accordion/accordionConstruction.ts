import { cx } from "classix";
import { textConstruction } from "../Text/textConstruction";
import { iconConstruction } from "../Icon/iconConstruction";
import { stackConstruction } from "../Stack/stackConstruction";
import {
  baseAccordionConstruction,
  type BaseAccordionRootVariants,
  type Variants,
} from "../base/Accordion/baseAccordionConstruction";
import { header, headerText, headerButton } from "./Accordion.css";

export type { Variants };

export type AccordionRootVariants = BaseAccordionRootVariants;

export type AccordionSizeVariants = {
  /** @default "md" */
  size?: Variants["size"];
};

export type AccordionExpandedVariants = {
  /** @default false */
  expanded?: boolean;
};

/**
 * `Accordion`'s own classes, without those of `base/Accordion`, `Stack`, `Text`,
 * and `Icon`. `Accordion.tsx` applies these rather than the construction's
 * slots, because each of those layers adds its own class at render time and
 * would double it.
 */
export const accordionOwnClasses = {
  header,
  headerText,
  headerButton,
};

export interface AccordionConstruction {
  /** Complete class string for the root element, resolving the `size` × `variant="solid"` compound variant that sets border radius. */
  root: (variants?: AccordionRootVariants) => string;
  /** The heading element wrapping the header button. Its tag is set by `headerAs`. */
  header: string;
  /** Complete class string for the header button. */
  headerButton: string;
  /** Complete class string for the header title, composing `Text`'s `paragraphLG` (`paragraphMD` for `size: "sm"`) variant. */
  headerText: (variants?: AccordionSizeVariants) => string;
  /** Complete class string for the chevron icon, given whether the accordion is expanded. Composes `Icon`'s `secondary` colour. */
  chevronIcon: (variants?: AccordionExpandedVariants) => string;
  /** Complete class string for the grid wrapper that animates the content region's height, given whether the accordion is expanded. */
  contentWrapper: (variants?: AccordionExpandedVariants) => string;
  /** Clips the content region during the height animation. Also carries the native `inert` attribute while collapsed — see "Runtime-set attributes". */
  contentInner: string;
  /** Complete class string for the content region, given whether the accordion is expanded. Composes `Stack`'s own class, since the content region is itself a `Stack`. */
  content: (variants?: AccordionExpandedVariants) => string;
  /**
   * The inline CSS custom properties `Stack` and `Icon` read, as `var(--name)`
   * references. To set one, assign the custom property inside the reference:
   * `var(--x)` → `style="--x: 16px"`.
   *
   * `Accordion` assigns `gap` on `header`, `headerButton`, and `content`
   * (`content` also gets `stackConstruction.vars.gap` set to the `16`
   * dimension token), and `iconSize` on `chevronIcon`, set to the
   * `feedback.icon.sm` theme token. Values are the consumer's to assign — the
   * contract exports names only.
   */
  vars: {
    gap: typeof stackConstruction.vars.gap;
    iconSize: typeof iconConstruction.vars.size;
  };
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors. Use `accordionClasses` for selector-safe
 * single class names.
 *
 * ## DOM requirements
 *
 * - `root` renders as a `Stack` with `gap={0}` — the header and content
 *   elements below are its direct children, in order.
 * - `header` wraps `headerButton` and is the element whose tag `headerAs`
 *   sets (`"h3"` by default). This is a DOM and ARIA requirement of the
 *   disclosure pattern: the button that toggles the section must sit inside
 *   its heading.
 * - `headerButton` is a real `<button>` holding, in order, a `<span>`
 *   carrying `headerText` and the chevron icon carrying `chevronIcon`. The
 *   title text inside that `<span>` must itself be wrapped in a `<b>` element
 *   for its bold weight — `headerText`'s `paragraphLG`/`paragraphMD` variant
 *   is regular weight on its own; the bold comes from `Text`'s global rule on
 *   a `<b>` descendant (see `textConstruction`), not from `headerText`.
 * - `chevronIcon`, `content`, and `headerButton`'s hover/focus/border-radius
 *   rules key off descendant selectors on the root's `size` and `variant`
 *   classes (and, for `headerButton`'s border radius, the root's
 *   `data-expanded` attribute — see "Runtime-set attributes") — none of
 *   these takes a `size`/`variant` argument of its own beyond what's noted
 *   above.
 * - Below the header sits `contentWrapper`, wrapping `contentInner`, wrapping
 *   `content`. `content` is itself a `Stack` (`gap={16}`) holding the
 *   accordion's children.
 *
 * ## ARIA
 *
 * - `headerButton` carries `aria-expanded` (mirroring the expanded state)
 *   and `aria-controls` (pointing at `content`'s `id`).
 * - `content` carries `role="region"`, `aria-labelledby` (pointing at
 *   `headerButton`'s `id`), and `aria-hidden` (the inverse of the expanded
 *   state).
 * - None of these have a class equivalent — the consumer sets them directly
 *   and keeps the two elements' `id`/`aria-*` pairs in sync.
 *
 * ## Runtime-set attributes
 *
 * - `data-expanded="true" | "false"` on the root. Only `headerButton`'s
 *   border radius reads it (for `variant: "solid"`, collapsed gets full
 *   corner rounding instead of top-corners-only); every other expand/collapse
 *   effect is class-driven through `contentWrapper`, `content`, and
 *   `chevronIcon`'s `expanded` argument above.
 * - `inert` on `contentInner` while collapsed, disabling interaction with
 *   hidden content. No class equivalent.
 * - The native `disabled` attribute on `headerButton`, kept in lockstep with
 *   `root`'s `disabled` variant — `headerButton`'s cursor and hover rules
 *   read the root's class, not the button's own `:disabled` state.
 *
 * ## Inline CSS custom properties
 *
 * See `vars`.
 */
export const accordionConstruction: AccordionConstruction = {
  root: variants =>
    cx(
      stackConstruction.root({ gap: false }),
      baseAccordionConstruction.root(variants)
    ),
  header: cx(stackConstruction.root(), accordionOwnClasses.header),
  headerButton: cx(
    stackConstruction.root({
      align: "center",
      direction: "row",
      justify: "space-between",
    }),
    accordionOwnClasses.headerButton
  ),
  headerText: ({ size = "md" }: AccordionSizeVariants = {}) =>
    cx(
      textConstruction.root({
        variant: size === "sm" ? "paragraphMD" : "paragraphLG",
      }),
      accordionOwnClasses.headerText
    ),
  chevronIcon: ({ expanded = false }: AccordionExpandedVariants = {}) =>
    cx(
      iconConstruction.root({ color: "secondary" }),
      baseAccordionConstruction.chevronIcon,
      expanded && baseAccordionConstruction.chevronIconExpanded
    ),
  contentWrapper: ({ expanded = false }: AccordionExpandedVariants = {}) =>
    cx(
      baseAccordionConstruction.contentWrapper,
      expanded && baseAccordionConstruction.contentWrapperExpanded
    ),
  contentInner: baseAccordionConstruction.contentInner,
  content: ({ expanded = false }: AccordionExpandedVariants = {}) =>
    cx(
      stackConstruction.root({ gap: true }),
      baseAccordionConstruction.content,
      baseAccordionConstruction.contentSlot,
      expanded && baseAccordionConstruction.contentSlotExpanded
    ),
  vars: {
    gap: stackConstruction.vars.gap,
    iconSize: iconConstruction.vars.size,
  },
};
