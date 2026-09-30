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

export interface TabsClasses {
  /** The outermost element's static class. */
  wrapper: string;
  /** Applied to whichever element is `Tabs`' outer boundary — see `tabsConstruction`'s `root` for which one. */
  root: string;
  /** The tablist row's own recipe base class. */
  list: string;
  /** `list`'s alignment variant classes. */
  align: {
    start: string;
    center: string;
    end: string;
  };
  /** `list`'s scroll-enablement variant classes — `false` still carries the overflow/scrollbar styles used when scrolling is enabled. */
  disableScroll: {
    true: string;
    false: string;
  };
  /** Applied to `list` while the selection-change animation is in progress. */
  animating: string;
  /** `list`'s per-`size` column-gap classes. */
  columnGap: {
    lg: string;
    md: string;
    sm: string;
  };
  /** The element positioning one scroll button — base variant classes only, not its `dir`/`side` compound refinements. */
  scrollButtonContainer: {
    dir: {
      ltr: string;
      rtl: string;
    };
    side: {
      left: string;
      right: string;
    };
  };
  /** A scroll button's own overlay class, layered onto `IconButton`'s classes. */
  scrollButton: string;
  /** The divider between the list and the tab panels. */
  divider: string;
  /** The animated selection indicator. */
  indicator: string;
  /** The tabpanel element. */
  content: string;
}

const listVariants = tabList.classNames.variants;
const scrollButtonContainerVariants = scrollButtonContainer.classNames.variants;

/**
 * Single class names for targeting `Tabs` from a consumer's own stylesheets.
 *
 * Every value is exactly one class name, so it is safe to use as a CSS
 * selector. `scrollButtonContainer`'s compound `dir`×`side` refinements have
 * no name of their own — apply `tabsConstruction.scrollButtonContainer`'s
 * resolved multi-class string to get them. `align`'s and `columnGap`'s base
 * recipe class, and `list` alone, are similarly partial — for the resolved
 * multi-class string, use `tabsConstruction` instead.
 */
export const tabsClasses: TabsClasses = {
  wrapper: tabListWrapper,
  root,
  list: tabList.classNames.base,
  align: {
    start: listVariants.align.start,
    center: listVariants.align.center,
    end: listVariants.align.end,
  },
  disableScroll: {
    true: listVariants.disableScroll.true,
    false: listVariants.disableScroll.false,
  },
  animating: animated.classNames.variants.animating.true,
  columnGap: {
    lg: columnGap.classNames.variants.size.lg,
    md: columnGap.classNames.variants.size.md,
    sm: columnGap.classNames.variants.size.sm,
  },
  scrollButtonContainer: {
    dir: {
      ltr: scrollButtonContainerVariants.dir.ltr,
      rtl: scrollButtonContainerVariants.dir.rtl,
    },
    side: {
      left: scrollButtonContainerVariants.side.left,
      right: scrollButtonContainerVariants.side.right,
    },
  },
  scrollButton,
  divider,
  indicator: underline,
  content,
};
