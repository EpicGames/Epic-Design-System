import React from "react";
import type { BaseNode, CacheItemMap } from "../types";
import { FocusScopeContext } from "../FocusScopeContext";
import { type UseStateRefArg, type UseStateReturnValue } from "./useState";

export const useCache = <T extends BaseNode>(
  ref: UseStateRefArg<T>,
  { state }: UseStateReturnValue
) => {
  const { cacheRef } = React.useContext(FocusScopeContext);

  React.useEffect(() => {
    const node = ref.current;

    if (node === null) return;

    const cache = cacheRef.current;
    const items: CacheItemMap = {};

    state.groups.forEach(({ name, loop = false, index }) => {
      items[name] = {
        name,
        skip: state.skip,
        loop,
        suppressed: state.suppressed,
        index,
        node,
        tabbables: state.tabbables,
      };
    });

    cache.set(node, items);

    return () => {
      cache.delete(node);
    };
  }, [
    ref,
    state.groups,
    state.skip,
    state.suppressed,
    state.index,
    state.tabbables,
    cacheRef,
  ]);
};
