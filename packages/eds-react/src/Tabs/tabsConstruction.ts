import { cx } from "classix";
import type { RecipeVariants } from "@vanilla-extract/recipes";
import { stackConstruction } from "../Stack/stackConstruction";
import { iconButtonConstruction } from "../IconButton/iconButtonConstruction";
import type { Variants as TabVariants } from "../Tab/tabConstruction";
// Imported after `stackConstruction` on purpose: `list` puts `Stack`'s `gap`
// variant and this file's `columnGap` recipe on the same tablist element, and
// `gap` assigns `column-gap` through the shorthand. The later stylesheet wins,
// so `columnGap`'s per-size value only holds while `./Tabs.css` is emitted last.
import {
  root,
  animated,
  tabList,
  columnGap,
  content,
  tabListWrapper,
  scrollButtonContainer,
  scrollButton,
  divider,
  underline,
} from "./Tabs.css";

export type TabsSize = NonNullable<TabVariants["size"]>;
export type TabsAlign = NonNullable<RecipeVariants<typeof tabList>>["align"];
export type TabsScrollDir = NonNullable<
  RecipeVariants<typeof scrollButtonContainer>
>["dir"];
export type TabsScrollSide = NonNullable<
  RecipeVariants<typeof scrollButtonContainer>
>["side"];

export type TabsListVariants = {
  /** @default "start" */
  align?: TabsAlign;
  /** @default false */
  disableScroll?: boolean;
  /** @default "md" */
  size?: TabsSize;
  /** Whether the selection-change animation is in progress. @default false */
  animating?: boolean;
  /**
   * Whether this list stands alone with no `outerContainer` wrapping it.
   * `outerContainer` already carries `root`, so set this to `false` when
   * composing `list` inside it, to avoid applying `root` twice.
   * @default true
   */
  standalone?: boolean;
};

export type TabsOuterContainerVariants = {
  /** Whether a `gap` is set between the list and the tab panels. @default true */
  gap?: boolean;
};

export type TabsScrollButtonContainerVariants = {
  dir: TabsScrollDir;
  side: TabsScrollSide;
};

/**
 * `Tabs`' own classes, without `Stack`'s or `IconButton`'s. `Tabs.tsx`
 * applies these rather than the construction's slots, because it renders the
 * real `Stack` and `IconButton` components, which add their own classes at
 * render time and would double them.
 *
 * `tabList`, `animated`, and `columnGap` stay separate, rather than bundled
 * like `tabsConstruction.list`, because content-mode `Tabs.tsx` applies them
 * to two different elements in source (`BaseTabs.List` and a nested `Stack`)
 * that Radix's `asChild` merges into one only at render time.
 */
export const tabsOwnClasses = {
  wrapper: tabListWrapper,
  root,
  tabList: ({
    align = "start",
    disableScroll = false,
  }: Pick<TabsListVariants, "align" | "disableScroll"> = {}) =>
    tabList({ align, disableScroll }),
  animated: ({ animating = false }: Pick<TabsListVariants, "animating"> = {}) =>
    animated({ animating }),
  columnGap: ({ size = "md" }: Pick<TabsListVariants, "size"> = {}) =>
    columnGap({ size }),
  scrollButtonContainer: (variants: TabsScrollButtonContainerVariants) =>
    scrollButtonContainer(variants),
  scrollButton,
  divider,
  indicator: underline,
  content,
};

export interface TabsConstruction {
  /** Complete class string for the outermost element. */
  wrapper: string;
  /**
   * The static class carrying `width: 100%` and `box-sizing: content-box`.
   * Which element it belongs on depends on whether any `Tab` has `content` —
   * see DOM requirements. `list` and `outerContainer` each fold it in
   * through their own variant options rather than requiring it be applied
   * separately.
   */
  root: string;
  /**
   * Complete class string for the tablist row — the element carrying
   * `role="tablist"`, the individual `Tab` elements, and `indicator`.
   *
   * Returns a multi-class string — apply it to `className`, never use it as
   * a CSS selector.
   */
  list: (variants?: TabsListVariants) => string;
  /**
   * Complete class string for the element wrapping `list` and the tab
   * panels, present only when at least one `Tab` has `content`. See
   * `@epicgames/eds-react/classes/Stack` for the layer this composes.
   */
  outerContainer: (variants?: TabsOuterContainerVariants) => string;
  /** Complete class string for the element positioning one scroll button. */
  scrollButtonContainer: (
    variants: TabsScrollButtonContainerVariants
  ) => string;
  /**
   * Complete class string for a scroll button. Composes
   * `@epicgames/eds-react/classes/IconButton`'s `root` at the exact variant selection
   * `Tabs.tsx` passes: `{ size: "sm", round: true }`, with `variant` and
   * `iconColor` left at `IconButton`'s own defaults (`"solid"` and
   * `"primary"`). `IconButton`'s `icon` and `loadingIndicator` slots are not
   * restated here — the scroll button never enters a loading state.
   */
  scrollButton: string;
  /** The full-width divider between the list and the tab panels, present only when the `divider` prop is set. */
  divider: string;
  /**
   * The animated selection indicator. A real child of `list`, positioned
   * with inline styles at runtime — see Runtime-set attributes.
   */
  indicator: string;
  /** The tabpanel element, present only in content mode. */
  content: string;
  /**
   * The inline CSS custom properties `list` and `outerContainer` read for
   * their gaps, as `var(--name)` references. To set one, assign the custom
   * property inside the reference: `var(--x)` → `style="--x: 16px"`.
   *
   * These are names only, never assigned values. See Inline CSS custom
   * properties for which value `Tabs` assigns to each.
   */
  vars: {
    rowGap: typeof stackConstruction.vars.rowGap;
    gap: typeof stackConstruction.vars.gap;
  };
}

/**
 * Callable slots return multi-class strings — apply them to `className`,
 * never use them as CSS selectors.
 *
 * `Tabs` renders `Tab` — see `@epicgames/eds-react/classes/Tab` for its slots, not
 * restated here.
 *
 * ## DOM requirements
 *
 * - `wrapper` is the outermost element. Its children, in order: the start
 *   scroll button (conditional), the end scroll button (conditional),
 *   `list` (or `outerContainer` in content mode), and `divider` (conditional).
 * - A scroll button exists only when `disableScroll` is `false` **and** the
 *   list is overflowing; the start and end buttons are independently gated
 *   on whether the list can still scroll further in that direction. With
 *   `disableScroll` true, or with no overflow, no scroll button element is
 *   rendered at all — there is no hidden/disabled state to fall back on.
 * - `divider` exists only when the `divider` prop is `true`.
 * - Content mode — when at least one `Tab` has a `content` prop — inserts
 *   `outerContainer` around `list` and the tab panels, and moves `root` from
 *   `list` onto `outerContainer`. Without content mode, `list` is a direct
 *   child of `wrapper` and carries `root` itself. `content` elements (the
 *   tabpanels) exist only in content mode.
 * - `indicator` is always a real child of `list`, rendered after every
 *   `Tab` element, in both modes.
 *
 * ## ARIA
 *
 * - `list` carries `role="tablist"` in both modes — set directly outside
 *   content mode, supplied by Radix's `Tabs.List` (`asChild`, onto the same
 *   element) inside it.
 * - Rest props passed to `Tabs` (including `aria-label`) land on `wrapper`
 *   outside content mode, and on `outerContainer` inside it.
 * - Each scroll button carries `aria-hidden` and `tabIndex={-1}` — it is
 *   never reachable by keyboard navigation; scrolling by button is a
 *   pointer-only affordance.
 *
 * ## Runtime-set attributes
 *
 * - `align` on `list` is forced to `"start"` whenever the list is
 *   overflowing, regardless of the `align` prop's value.
 * - The selection indicator has no class-only equivalent — reproducing it
 *   needs all of the following, kept in sync:
 *   - `list`'s `animating` variant reflects whether a selection-change
 *     transition is in progress. It starts `false`, becomes `true`
 *     the moment the previously-selected and newly-selected `Tab` are both
 *     visible and different from each other (skipped on first render), and
 *     returns to `false` when `indicator`'s `transitionend` fires.
 *   - While `animating` is `false`, each selected `Tab`'s own `::before`
 *     underline (from `@epicgames/eds-react/classes/Tab`) is the visible indicator,
 *     and `indicator` is transparent.
 *   - While `animating` is `true`, `indicator` becomes visible and animates
 *     via **inline `style`** — not a CSS custom property — set to
 *     `{ transform: "translateX(<x>px)", width: "<w>px" }`, recalculated on
 *     every DOM mutation of `list` (via `MutationObserver`) through
 *     `requestAnimationFrame`. For a left-to-right list, `x` is the selected
 *     `Tab`'s `offsetLeft` and `w` is its `clientWidth`. For a right-to-left
 *     list, `x` is `-(list.offsetWidth - tab.offsetLeft - tab.offsetWidth)`
 *     and `w` is unchanged.
 *
 * ## Inline CSS custom properties
 *
 * - `vars.rowGap` on `list`, set to the `20` / `16` / `12` dimension token
 *   for `size` `"lg"` / `"md"` / `"sm"` respectively.
 * - `vars.gap` on `outerContainer`, set to the `gap` prop's dimension token
 *   (`16` by default), or omitted (along with the `gap` variant) when `gap`
 *   is explicitly `0`.
 * - The selection indicator's `transform` / `width` (see Runtime-set
 *   attributes) are plain inline style properties, not custom properties.
 *
 * ## Not covered
 *
 * - The scroll buttons' chevrons are not consumer-supplied: `Tabs.tsx`
 *   always renders `ChevronLeftIcon` or `ChevronRightIcon` (both
 *   `size={20}`) itself, choosing between them to match that button's
 *   `side` (see `scrollButtonContainer`) — `side: "left"` renders
 *   `ChevronLeftIcon`, `side: "right"` renders `ChevronRightIcon`. Neither
 *   has a class of its own; a reimplementation must render the matching
 *   icon component directly, not a consumer-supplied node.
 * - Each `Tab`'s optional `icon`, unlike the chevrons above, is a
 *   consumer-supplied `React.ReactNode` with no class of its own to
 *   reproduce.
 *
 * `useTabsScroll`'s overflow-detection thresholds are behavioural, not
 * styling, and have no class or inline-style surface.
 */
export const tabsConstruction: TabsConstruction = {
  wrapper: cx(stackConstruction.root(), tabsOwnClasses.wrapper),
  root: tabsOwnClasses.root,
  list: ({
    align,
    disableScroll,
    size,
    animating,
    standalone = true,
  }: TabsListVariants = {}) =>
    cx(
      // `Tabs.tsx` passes these own classes into `Stack`'s `className` prop,
      // and both `Stack` and `base/Stack` append their consumer-passed
      // `className` after their own classes — so `stackConstruction.root`
      // must come first here too, to match the rendered element's actual
      // class order.
      stackConstruction.root({ direction: "row", noWrap: true, rowGap: true }),
      standalone ? tabsOwnClasses.root : undefined,
      tabsOwnClasses.tabList({ align, disableScroll }),
      tabsOwnClasses.animated({ animating }),
      tabsOwnClasses.columnGap({ size })
    ),
  outerContainer: ({ gap = true }: TabsOuterContainerVariants = {}) =>
    cx(stackConstruction.root({ gap }), tabsOwnClasses.root),
  scrollButtonContainer: variants =>
    tabsOwnClasses.scrollButtonContainer(variants),
  scrollButton: cx(
    iconButtonConstruction.root({ size: "sm", round: true }),
    tabsOwnClasses.scrollButton
  ),
  divider: tabsOwnClasses.divider,
  indicator: tabsOwnClasses.indicator,
  content: tabsOwnClasses.content,
  vars: {
    rowGap: stackConstruction.vars.rowGap,
    gap: stackConstruction.vars.gap,
  },
};
