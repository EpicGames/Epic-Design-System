import React from "react";
import type {
  BaseNode,
  Name,
  Tabbable,
  Sort,
  OutOfBoundsCallback,
} from "../types";
import { getInteractionItems } from "../utils/getInteractionItems";
import { FocusScopeContext } from "../FocusScopeContext";
import { type UseStateRefArg, type UseStateReturnValue } from "./useState";

type UseInteractionsReturnValue = (
  args: {
    type: "self" | "first" | "last" | "next" | "previous";
  } & Partial<Name> &
    Partial<Tabbable<"first">> &
    Partial<OutOfBoundsCallback> &
    Partial<Sort>
) => void;

export const useInteractions = <T extends BaseNode>(
  ref: UseStateRefArg<T>,
  { state, setState }: UseStateReturnValue
): UseInteractionsReturnValue => {
  const { focusRef, cacheRef } = React.useContext(FocusScopeContext);

  React.useEffect(() => {
    const node = ref.current;

    if (node === null) return;

    const controller = new AbortController();
    let clicked = false;

    node.addEventListener("mousedown", () => (clicked = !state.click), {
      signal: controller.signal,
    });
    node.addEventListener("mouseup", () => (clicked = false), {
      signal: controller.signal,
    });
    node.addEventListener(
      "focus",
      () => {
        if (clicked) return;

        setState(state => ({ ...state, active: true, focused: true }));
      },
      { signal: controller.signal }
    );
    node.addEventListener(
      "blur",
      () => {
        if (clicked) return;

        if (focusRef.current) setState(state => ({ ...state, active: false }));
        setState(state => ({ ...state, focused: false }));
      },
      { signal: controller.signal }
    );
    node.addEventListener(
      "focusin",
      () => {
        if (clicked) return;

        setState(state => ({ ...state, activeIn: true, focusedIn: true }));
      },
      { signal: controller.signal }
    );
    node.addEventListener(
      "focusout",
      () => {
        if (clicked) return;

        if (focusRef.current)
          setState(state => ({ ...state, activeIn: false }));
        setState(state => ({ ...state, focusedIn: false }));
      },
      { signal: controller.signal }
    );

    return () => {
      controller.abort();
    };
  }, [ref, state.click, setState, focusRef]);

  React.useEffect(() => {
    const controller = new AbortController();

    state.tabbables.forEach(node => {
      if (state.suppressed) {
        node.tabIndex = -1;

        node.addEventListener("focus", () => (node.tabIndex = 0), {
          signal: controller.signal,
        });
        node.addEventListener("blur", () => (node.tabIndex = -1), {
          signal: controller.signal,
        });
      } else {
        node.tabIndex = 0;
      }
    });

    return () => {
      controller.abort();
    };
  }, [state.suppressed, state.tabbables]);

  return React.useCallback<UseInteractionsReturnValue>(
    ({ type, name, tabbable, sort, onOutOfBounds }) => {
      let items = getInteractionItems({
        cache: cacheRef.current,
        name: name || state.names[0],
        tabbable,
        sort,
      });

      if (type === "self") {
        const item = items.find(
          item =>
            item.node === ref.current ||
            (item.parent === ref.current && item.first)
        );

        if (item === undefined) return;

        focusRef.current = true;
        item.node.focus();
      }

      if (type === "first" || type === "last") {
        const index = type === "first" ? 0 : items.length - 1;

        focusRef.current = true;
        items[index].node.focus();
      }

      if (type === "previous" || type === "next") {
        const find = type === "next" ? "findLast" : "find";
        const item = items[find](
          item =>
            item.parent === document.activeElement ||
            item.node === document.activeElement
        );

        if (item === undefined) return;

        const { loop, first, last, node, parent } = item;

        if (tabbable === "first")
          items = items.filter(
            item =>
              item.parent === null ||
              item.node === node ||
              (item.first && item.parent !== parent)
          );

        const shift = type === "next" ? 1 : -1;
        const index = items.indexOf(item) + shift;

        let inBoundsIndex = index;
        if (inBoundsIndex < 0) inBoundsIndex = loop ? items.length - 1 : 0;
        if (inBoundsIndex >= items.length)
          inBoundsIndex = loop ? 0 : items.length - 1;

        focusRef.current = true;
        items[inBoundsIndex].node.focus();

        const outOfBounds = index < 0 || index >= items.length;
        if (outOfBounds) onOutOfBounds?.({ first, last, loop });
      }

      focusRef.current = false;
    },
    [ref, focusRef, cacheRef, state.names]
  );
};
