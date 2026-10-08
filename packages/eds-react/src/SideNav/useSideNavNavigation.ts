import React from "react";

export type UseSideNavNavigationReturn = {
  navRef: React.RefObject<HTMLElement | null>;
  activeItemIndex: number;
  setActiveItemIndex: React.Dispatch<React.SetStateAction<number>>;
  registerItem: (index: number, el: HTMLElement) => void;
  unregisterItem: (index: number) => void;
  getNextItemIndex: () => number;
  navId: string;
};

export const useSideNavNavigation = (): UseSideNavNavigationReturn => {
  const navId = React.useId();
  const navRef = React.useRef<HTMLElement>(null);
  const [activeItemIndex, setActiveItemIndex] = React.useState(-1);
  const itemCounterRef = React.useRef(0);
  const mountedItemsRef = React.useRef<Map<number, HTMLElement>>(new Map());

  const getNextItemIndex = React.useCallback(() => {
    const index = itemCounterRef.current;
    itemCounterRef.current += 1;
    return index;
  }, []);

  const findFirstDomOrderIndex = React.useCallback(() => {
    let firstIndex = -1;
    let firstEl: HTMLElement | null = null;
    mountedItemsRef.current.forEach((el, idx) => {
      const prevFirst: HTMLElement | null = firstEl;
      if (prevFirst === null) {
        firstEl = el;
        firstIndex = idx;
        return;
      }
      if (
        prevFirst.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_PRECEDING
      ) {
        firstEl = el;
        firstIndex = idx;
      }
    });
    return firstIndex;
  }, []);

  const registerItem = React.useCallback(
    (index: number, el: HTMLElement) => {
      mountedItemsRef.current.set(index, el);
      // Re-anchor only when the active item is missing — otherwise a newly
      // mounting item would steal the anchor from an item the user is already
      // interacting with.
      setActiveItemIndex(prev => {
        if (prev === -1 || !mountedItemsRef.current.has(prev)) {
          return findFirstDomOrderIndex();
        }
        return prev;
      });
    },
    [findFirstDomOrderIndex]
  );

  const unregisterItem = React.useCallback((index: number) => {
    mountedItemsRef.current.delete(index);
    // Reset to -1 (instead of picking the next candidate here) so a
    // registerItem firing later in the same commit can pick by DOM order,
    // not by whichever index unregistered first. The effect below is the
    // fallback when no registerItem follows.
    setActiveItemIndex(prev => (prev === index ? -1 : prev));
  }, []);

  // Fallback for the "active unmounted, nothing new mounted" case — the
  // registerItem path would otherwise never run, leaving the nav with no
  // tabbable item.
  React.useEffect(() => {
    if (activeItemIndex === -1 && mountedItemsRef.current.size > 0) {
      const next = findFirstDomOrderIndex();
      if (next !== -1) setActiveItemIndex(next);
    }
  }, [activeItemIndex, findFirstDomOrderIndex]);

  return {
    navRef,
    activeItemIndex,
    setActiveItemIndex,
    registerItem,
    unregisterItem,
    getNextItemIndex,
    navId,
  };
};
