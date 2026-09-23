import React from "react";
import { useFocusScope } from "../internal/FocusScope";
import { useSideNavNavigationContext } from "./useSideNavContext";
import { useSideNavTreeParentRef } from "./useSideNavTreeContext";

export type UseSideNavItemOptions = {
  itemRef: React.RefObject<HTMLElement | null>;
  disabled?: boolean;
  onKeyDown?: (event: React.KeyboardEvent) => void;
};

export type UseSideNavItemReturn = {
  tabIndex: number;
  handleKeyDown: (event: React.KeyboardEvent) => void;
  focusNext: (args?: { name?: string }) => void;
  navId: string;
};

export const useSideNavItem = ({
  itemRef,
  disabled = false,
  onKeyDown,
}: UseSideNavItemOptions): UseSideNavItemReturn => {
  const {
    getNextItemIndex,
    setActiveItemIndex,
    registerItem,
    unregisterItem,
    activeItemIndex,
    navId,
  } = useSideNavNavigationContext();

  const itemIndexRef = React.useRef<number | null>(null);
  if (itemIndexRef.current === null) {
    itemIndexRef.current = getNextItemIndex();
  }
  const itemIndex = itemIndexRef.current;

  // The DOM element (not just the index) is passed so the registry can
  // re-anchor by DOM order after a consumer-driven item swap — registration
  // order alone would pick a stale persistent sibling over the new first item.
  React.useEffect(() => {
    if (disabled) return;
    const el = itemRef.current;
    if (!el) return;
    registerItem(itemIndex, el);
    return () => {
      unregisterItem(itemIndex);
    };
  }, [itemIndex, disabled, registerItem, unregisterItem, itemRef]);

  const { focused, focusNext, focusPrevious, focusFirst, focusLast } =
    useFocusScope(
      itemRef,
      React.useMemo(
        () => ({
          skip: disabled,
          groups: [{ name: navId }],
        }),
        [disabled, navId]
      )
    );

  React.useEffect(() => {
    if (focused && !disabled) {
      setActiveItemIndex(itemIndex);
    }
  }, [focused, disabled, itemIndex, setActiveItemIndex]);

  const parentTriggerRef = useSideNavTreeParentRef();

  const handleKeyDown = (event: React.KeyboardEvent) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusNext({ name: navId });
        break;
      case "ArrowUp":
        event.preventDefault();
        focusPrevious({ name: navId });
        break;
      case "ArrowLeft":
        if (parentTriggerRef?.current) {
          event.preventDefault();
          parentTriggerRef.current.focus();
        }
        break;
      case "Home":
        event.preventDefault();
        focusFirst({ name: navId });
        break;
      case "End":
        event.preventDefault();
        focusLast({ name: navId });
        break;
    }
  };

  const tabIndex = disabled ? -1 : activeItemIndex === itemIndex ? 0 : -1;

  return {
    tabIndex,
    handleKeyDown,
    focusNext: (args?: { name?: string }) => focusNext(args ?? { name: navId }),
    navId,
  };
};
