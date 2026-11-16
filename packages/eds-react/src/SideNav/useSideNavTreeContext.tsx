import React from "react";

type SideNavTreeContextValue = {
  depth: number;
  parentTriggerRef: React.RefObject<HTMLElement | null> | null;
};

const SideNavTreeContext = React.createContext<SideNavTreeContextValue>({
  depth: 0,
  parentTriggerRef: null,
});

export const useSideNavTreeDepth = (): number => {
  return React.useContext(SideNavTreeContext).depth;
};

export const useSideNavTreeParentRef =
  (): React.RefObject<HTMLElement | null> | null => {
    return React.useContext(SideNavTreeContext).parentTriggerRef;
  };

export const SideNavTreeDepthProvider = ({
  depth,
  parentTriggerRef = null,
  children,
}: {
  depth: number;
  parentTriggerRef?: React.RefObject<HTMLElement | null> | null;
  children: React.ReactNode;
}) => (
  <SideNavTreeContext.Provider value={{ depth, parentTriggerRef }}>
    {children}
  </SideNavTreeContext.Provider>
);
