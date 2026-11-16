import type {
  BaseNode,
  Name,
  Names,
  OutOfBoundsCallback,
  Skip,
  Active,
  ActiveIn,
  Tabbable,
  Focused,
  FocusedIn,
  Index,
  Sort,
} from "../types";
import {
  type UseStateRefArg,
  type UseStateOptionsArg,
  useState,
} from "../hooks/useState";
import { useCache } from "../hooks/useCache";
import { useInteractions } from "./useInteractions";

export type UseFocusScopeReturnValue = Partial<Index> &
  Names &
  Skip &
  Active &
  ActiveIn &
  Focused &
  FocusedIn & {
    focus: (args?: Partial<Tabbable>) => void;
    focusFirst: (
      args?: Partial<Name> & Partial<Tabbable> & Partial<Sort>
    ) => void;
    focusLast: UseFocusScopeReturnValue["focusFirst"];
    focusPrevious: (
      args?: Partial<Name> &
        Partial<Tabbable<"first">> &
        Partial<Sort> &
        Partial<OutOfBoundsCallback>
    ) => void;
    focusNext: UseFocusScopeReturnValue["focusPrevious"];
  };

export const useFocusScope = <T extends BaseNode>(
  ref: UseStateRefArg<T>,
  options: UseStateOptionsArg<T>
): UseFocusScopeReturnValue => {
  const { state, setState } = useState(ref, options);
  const { index, names, skip, active, activeIn, focused, focusedIn } = state;

  useCache(ref, { state, setState });
  const focus = useInteractions(ref, { state, setState });

  return {
    index,
    names,
    skip,
    active,
    activeIn,
    focused,
    focusedIn,
    focus: args => focus({ type: "self", ...args }),
    focusFirst: args => focus({ type: "first", ...args }),
    focusLast: args => focus({ type: "last", ...args }),
    focusNext: args => focus({ type: "next", ...args }),
    focusPrevious: args => focus({ type: "previous", ...args }),
  };
};
