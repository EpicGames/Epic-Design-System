"use client";

import React from "react";
import type { BaseNode, BaseCache } from "./types";
import { FOCUS_SCOPE_ATTRIBUTE } from "./consts";

type ScopeRef = {
  /**
   * The ref object to separate the scope inside another scope.
   */
  scopeRef: React.RefObject<BaseNode | null>;
};

export type FocusScopeContextProps = ScopeRef & {
  cacheRef: React.MutableRefObject<BaseCache>;
  focusRef: React.MutableRefObject<boolean>;
};

const defaultFocusScopeContextProps: FocusScopeContextProps = {
  scopeRef: { current: null },
  focusRef: { current: false },
  cacheRef: {
    get current() {
      return new Map();
    },
  },
};

export const FocusScopeContext = React.createContext(
  defaultFocusScopeContextProps
);

type FocusScopeProviderProps = React.PropsWithChildren<ScopeRef>;

export const FocusScopeProvider: React.FC<FocusScopeProviderProps> = ({
  children,
  scopeRef,
}) => {
  const cacheRef = React.useRef(defaultFocusScopeContextProps.cacheRef.current);
  const focusRef = React.useRef(defaultFocusScopeContextProps.focusRef.current);
  const [syncedScopeRef, setSyncedScopeRef] = React.useState(
    defaultFocusScopeContextProps.scopeRef
  );

  React.useLayoutEffect(() => {
    const scope = scopeRef.current;

    if (scope === null) return;

    scope.setAttribute(FOCUS_SCOPE_ATTRIBUTE, "");
    setSyncedScopeRef({ current: scope });
  }, [scopeRef]);

  return (
    <FocusScopeContext.Provider
      value={{ scopeRef: syncedScopeRef, cacheRef, focusRef }}
    >
      {children}
    </FocusScopeContext.Provider>
  );
};
