import React from "react";
import type {
  BaseNode,
  Names,
  Tabbables,
  Index,
  Skip,
  Click,
  BaseActive,
  Active,
  ActiveIn,
  Suppressed,
  Focused,
  FocusedIn,
  Groups,
  Options,
} from "../types";
import { FOCUS_SCOPE_IGNORE_ATTRIBUTE } from "../consts";
import { getTabbables } from "../utils/getTabbables";
import { FocusScopeContext } from "../FocusScopeContext";

export type UseStateRefArg<T extends BaseNode = BaseNode> =
  React.RefObject<T | null>;
export type UseStateOptionsCallbackArg<T extends BaseNode = BaseNode> = (
  node: T
) => Options;
export type UseStateOptionsArg<T extends BaseNode = BaseNode> =
  | Options
  | UseStateOptionsCallbackArg<T>;

export type State = Skip &
  Active &
  ActiveIn &
  Suppressed &
  Focused &
  FocusedIn &
  Click &
  Groups &
  Names &
  Tabbables &
  Partial<Index>;

export type UseStateReturnValue = {
  state: State;
  setState: React.Dispatch<React.SetStateAction<State>>;
};

const initialState: State = {
  skip: false,
  active: false,
  activeIn: false,
  suppressed: false,
  focused: false,
  focusedIn: false,
  click: false,
  groups: [],
  names: [],
  tabbables: [],
};

export const useState = <T extends BaseNode>(
  ref: UseStateRefArg<T>,
  options: UseStateOptionsArg<T>
): UseStateReturnValue => {
  const [tick, setTick] = React.useState(0);
  const { scopeRef, cacheRef } = React.useContext(FocusScopeContext);
  const initialActiveRef = React.useRef<BaseActive>(undefined);
  const [state, setState] = React.useState<State>(initialState);

  React.useEffect(() => {
    const scope = scopeRef.current;

    if (scope === null) return;

    const observer = new MutationObserver(mutations => {
      const mutation = mutations.find(({ type }) => type === "childList");

      if (mutation) setTick(tick => tick + 1);
    });
    observer.observe(scope, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, [scopeRef]);

  React.useLayoutEffect(() => {
    const scope = scopeRef.current;
    const node = ref.current;

    if (scope === null || node === null) return;

    const {
      skip = initialState.skip,
      ignore = false,
      initialActive = initialState.active,
      suppressed = initialState.suppressed,
      click = initialState.click,
      index,
      groups,
    } = typeof options === "function" ? options(node) : options;

    if (ignore) {
      node.setAttribute(FOCUS_SCOPE_IGNORE_ATTRIBUTE, "");
    } else {
      node.removeAttribute(FOCUS_SCOPE_IGNORE_ATTRIBUTE);
    }

    setState(state => {
      const newState: State = {
        ...state,
        skip,
        active:
          initialActiveRef.current === undefined ? initialActive : state.active,
        activeIn:
          initialActiveRef.current === undefined
            ? initialActive
            : state.activeIn,
        suppressed,
        click,
        index,
        groups,
        names: groups.map(({ name }) => name),
        tabbables: getTabbables(node, scope),
      };

      initialActiveRef.current = initialActive;

      return newState;
    });
  }, [ref, scopeRef, cacheRef, options, tick]);

  return { state, setState };
};
