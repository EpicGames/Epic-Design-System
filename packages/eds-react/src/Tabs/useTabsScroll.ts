import { useResizeObserver } from "@react-aria/utils";
import React from "react";
import type { Direction } from "../internal/useDirection";

// Constants
const SCROLL_THRESHOLD = 1; // Sub-pixel rounding threshold for scroll detection
const SCROLL_PERCENTAGE = 0.8; // Scroll by 80% of viewport width
const DEBOUNCE_DELAY = 50; // Milliseconds to debounce scroll state updates
const OVERFLOW_THRESHOLD = 2; // Minimum pixels of overflow before showing scroll buttons (accounts for padding/rounding)

export type ScrollState = {
  isOverflown: boolean;
  canScrollStart: boolean;
  canScrollEnd: boolean;
};

export type UseTabsScrollParams = {
  listRef: React.RefObject<HTMLElement | null>;
  dir: Direction;
};

export type UseTabsScrollReturn = {
  isOverflown: boolean;
  canScrollStart: boolean;
  canScrollEnd: boolean;
  handleScroll: (direction: "start" | "end") => void;
};

/**
 * Custom hook for managing scroll state and behavior in Tabs component
 */
export function useTabsScroll({
  listRef,
  dir,
}: UseTabsScrollParams): UseTabsScrollReturn {
  const [scrollState, setScrollState] = React.useState<ScrollState>({
    isOverflown: false,
    canScrollStart: false,
    canScrollEnd: false,
  });
  const debounceTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const previousStateRef = React.useRef<ScrollState>({
    canScrollStart: false,
    canScrollEnd: false,
    isOverflown: false,
  });

  // Normalize scroll position for RTL (different browsers handle RTL scrollLeft differently)
  const getScrollDistance = React.useCallback(
    (element: HTMLElement) => {
      if (dir === "ltr") {
        return element.scrollLeft;
      }
      // RTL: normalize to always return positive values from 0 (start) to maxScroll (end)
      // In Chrome RTL: scrollLeft is 0 at start (right), negative when scrolled left
      return Math.abs(Math.min(0, element.scrollLeft));
    },
    [dir]
  );

  // Calculate whether overflow controls should be shown and which buttons are enabled
  const calculateScrollState = React.useCallback(
    (list: HTMLElement): ScrollState => {
      const scrollWidth = list.scrollWidth;
      const clientWidth = list.clientWidth;

      // Check if we currently have actual scroll overflow
      // Use OVERFLOW_THRESHOLD to avoid false positives from padding/rounding
      const isCurrentlyOverflowing =
        scrollWidth - clientWidth > OVERFLOW_THRESHOLD;

      let canScrollStart = false;
      let canScrollEnd = false;

      if (isCurrentlyOverflowing) {
        const scrollDistance = getScrollDistance(list);
        const maxScroll = scrollWidth - clientWidth;

        canScrollStart = scrollDistance > SCROLL_THRESHOLD;
        canScrollEnd = scrollDistance < maxScroll - SCROLL_THRESHOLD;
      }

      return {
        isOverflown: isCurrentlyOverflowing,
        canScrollStart,
        canScrollEnd,
      };
    },
    [getScrollDistance]
  );

  // Update scroll button visibility based on scroll position and overflow state
  const updateScrollState = React.useCallback(() => {
    const list = listRef.current;
    if (!list) return;

    // Clear any pending debounce
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Small debounce to batch rapid resize events
    debounceTimeoutRef.current = setTimeout(() => {
      const currentList = listRef.current;
      if (!currentList) return;

      const newState = calculateScrollState(currentList);

      // Only update state if something actually changed
      if (
        previousStateRef.current.isOverflown !== newState.isOverflown ||
        previousStateRef.current.canScrollStart !== newState.canScrollStart ||
        previousStateRef.current.canScrollEnd !== newState.canScrollEnd
      ) {
        previousStateRef.current = newState;
        setScrollState(newState);
      }
    }, DEBOUNCE_DELAY);
  }, [calculateScrollState, listRef]);

  // Set up scroll listener and resize observer
  React.useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    updateScrollState();
    list.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      list.removeEventListener("scroll", updateScrollState);
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, [updateScrollState, listRef]);

  useResizeObserver({ ref: listRef, onResize: updateScrollState });

  // Handle scroll button click
  const handleScroll = React.useCallback(
    (direction: "start" | "end") => {
      const list = listRef.current;
      if (!list) return;

      // Use offsetWidth (includes padding) for scroll calculation
      // This gives us the visible viewport width for scrolling
      const scrollAmount = list.offsetWidth * SCROLL_PERCENTAGE;
      const isScrollingBackward = direction === "start";
      const isLTR = dir === "ltr";

      // Calculate scroll direction multiplier
      // LTR: start=-1 (left), end=+1 (right)
      // RTL: start=+1 (right), end=-1 (left)
      const multiplier =
        (isScrollingBackward && isLTR) || (!isScrollingBackward && !isLTR)
          ? -1
          : 1;

      list.scrollBy({ left: scrollAmount * multiplier, behavior: "smooth" });
    },
    [dir, listRef]
  );

  return {
    isOverflown: scrollState.isOverflown,
    canScrollStart: scrollState.canScrollStart,
    canScrollEnd: scrollState.canScrollEnd,
    handleScroll,
  };
}
