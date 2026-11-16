import React from "react";
import type { SideNavSize, SideNavVariant } from "./primitives.css";

type SideNavNavigationContextValue = {
  activeItemIndex: number;
  setActiveItemIndex: (index: number) => void;
  registerItem: (index: number, el: HTMLElement) => void;
  unregisterItem: (index: number) => void;
  getNextItemIndex: () => number;
  navId: string;
};

type SideNavContextValue = {
  variant: SideNavVariant;
  size: SideNavSize;
};

export const SideNavContext = React.createContext<
  SideNavContextValue | undefined
>(undefined);

export const SideNavNavigationContext = React.createContext<
  SideNavNavigationContextValue | undefined
>(undefined);

export const useSideNavContext = () => {
  const context = React.useContext(SideNavContext);
  if (!context) {
    throw new Error(
      "SideNav context components must be used within SideNavRoot"
    );
  }
  return context;
};

export const useSideNavNavigationContext = () => {
  const context = React.useContext(SideNavNavigationContext);
  if (!context) {
    throw new Error(
      "SideNav navigation components must be used within SideNavRoot"
    );
  }
  return context;
};
