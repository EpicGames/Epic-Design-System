"use client";

import React from "react";
import { composeEventHandlers } from "./composeEventHandlers";
import type { Direction } from "./direction";

/**
 * Marks an element as an item of a roving-focus group. Items are read from the
 * DOM at keydown time, so they MUST be direct children of the container.
 */
const ITEM_ATTRIBUTE = "data-eds-roving-item";

export type RovingFocusOrientation = "horizontal" | "both";

export type RovingFocusItem = {
  /** Identifies the item; unique within the group. */
  key: string;
  /** A disabled item is never the tab stop and is skipped by the arrow keys. */
  disabled?: boolean;
};

type FocusIntent = "first" | "last" | "prev" | "next";

type ItemHandlers<E extends HTMLElement> = {
  onKeyDown?: React.KeyboardEventHandler<E>;
  onFocus?: React.FocusEventHandler<E>;
  onBlur?: React.FocusEventHandler<E>;
};

export type RovingFocusItemProps<E extends HTMLElement> = Required<
  ItemHandlers<E>
> & {
  tabIndex: 0 | -1;
  [ITEM_ATTRIBUTE]: "";
};

export type UseRovingFocusOptions = {
  /** The element whose direct children are the items. */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Every item, in DOM order. */
  items: ReadonlyArray<RovingFocusItem>;
  /** The selected item's key; it holds the tab stop while focus is outside. */
  selectedKey?: string;
  /**
   * `"horizontal"` handles only Left/Right; `"both"` also treats Up/Down as
   * previous/next in reading order.
   * @default "both"
   */
  orientation?: RovingFocusOrientation;
  /** Writing direction; Left/Right swap in `"rtl"`. */
  dir: Direction;
  /**
   * Wrap from the last item to the first and back.
   * @default true
   */
  loop?: boolean;
};

function getFocusIntent(
  key: string,
  orientation: RovingFocusOrientation,
  dir: Direction
): FocusIntent | undefined {
  // In RTL, ArrowLeft points forward in reading order.
  const k =
    dir === "rtl" && key === "ArrowLeft"
      ? "ArrowRight"
      : dir === "rtl" && key === "ArrowRight"
        ? "ArrowLeft"
        : key;
  if (orientation === "horizontal" && (k === "ArrowUp" || k === "ArrowDown"))
    return undefined;
  switch (k) {
    case "ArrowLeft":
    case "ArrowUp":
      return "prev";
    case "ArrowRight":
    case "ArrowDown":
      return "next";
    case "Home":
    case "PageUp":
      return "first";
    case "End":
    case "PageDown":
      return "last";
    default:
      return undefined;
  }
}

function isFocusable(element: Element) {
  return (
    !element.hasAttribute("disabled") &&
    element.getAttribute("aria-disabled") !== "true"
  );
}

/** Enabled items of the group, in DOM order. */
function getCandidates(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  return Array.from(container.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement &&
      child.hasAttribute(ITEM_ATTRIBUTE) &&
      isFocusable(child)
  );
}

/** The item that carries `tabIndex={0}`. */
export function resolveTabStop(
  items: ReadonlyArray<RovingFocusItem>,
  selectedKey: string | undefined,
  focusedKey: string | null
): string | undefined {
  const enabled = items.filter(item => !item.disabled).map(item => item.key);
  if (focusedKey !== null && enabled.includes(focusedKey)) return focusedKey;
  if (selectedKey !== undefined && enabled.includes(selectedKey))
    return selectedKey;
  return enabled[0];
}

/**
 * EDS-owned roving tabindex for a one-dimensional group of controls (WAI-ARIA
 * APG tabs and radio group keyboard model).
 *
 * The container is never a tab stop and focus is never redirected into the
 * group: exactly one enabled item renders `tabIndex={0}`, decided during
 * render. That removes the entry-focus handoff that made a late-mounted Radix
 * `RovingFocusGroup` swallow the first click under React 19.
 *
 * While focus is inside the group the last-focused item holds the tab stop;
 * once focus leaves, the stop returns to the selected item (or the first
 * enabled one), so re-entry with `Tab` always lands on the selection.
 *
 * Selection is not this hook's concern: arrow keys move focus only.
 */
export function useRovingFocus({
  containerRef,
  items,
  selectedKey,
  orientation = "both",
  dir,
  loop = true,
}: UseRovingFocusOptions) {
  const [focusedKey, setFocusedKey] = React.useState<string | null>(null);
  const tabStop = resolveTabStop(items, selectedKey, focusedKey);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    // Ignore keys bubbling up from content nested inside an item.
    if (event.target !== event.currentTarget) return;
    const intent = getFocusIntent(event.key, orientation, dir);
    if (intent === undefined) return;
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
      return;
    event.preventDefault();

    let candidates = getCandidates(containerRef.current);
    if (intent === "last" || intent === "prev") candidates.reverse();
    if (intent === "prev" || intent === "next") {
      const index = candidates.indexOf(event.currentTarget);
      candidates = loop
        ? [...candidates.slice(index + 1), ...candidates.slice(0, index + 1)]
        : candidates.slice(index + 1);
    }
    // Synchronously: a deferred focus is the kind of timing this hook removes.
    for (const candidate of candidates) {
      if (candidate === event.currentTarget) return;
      candidate.focus();
      if (candidate.ownerDocument.activeElement === candidate) return;
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLElement>) {
    const next = event.relatedTarget;
    const container = containerRef.current;
    if (!(next instanceof Node) || !container || !container.contains(next))
      setFocusedKey(null);
  }

  function getItemProps<E extends HTMLElement>(
    key: string,
    own: ItemHandlers<E> = {}
  ): RovingFocusItemProps<E> {
    return {
      [ITEM_ATTRIBUTE]: "",
      tabIndex: key === tabStop ? 0 : -1,
      onKeyDown: composeEventHandlers(own.onKeyDown, handleKeyDown),
      onFocus: composeEventHandlers(own.onFocus, () => setFocusedKey(key)),
      onBlur: composeEventHandlers(own.onBlur, handleBlur),
    };
  }

  return { getItemProps, tabStop };
}
