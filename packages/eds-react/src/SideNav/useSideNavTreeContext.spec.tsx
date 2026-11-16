import React from "react";
import { renderHook } from "@testing-library/react";
import {
  useSideNavTreeDepth,
  useSideNavTreeParentRef,
  SideNavTreeDepthProvider,
} from "./useSideNavTreeContext";

describe("useSideNavTreeDepth", () => {
  it("returns 0 by default (no provider)", () => {
    const { result } = renderHook(() => useSideNavTreeDepth());
    expect(result.current).toBe(0);
  });

  it("returns the depth from provider", () => {
    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SideNavTreeDepthProvider depth={3}>{children}</SideNavTreeDepthProvider>
    );

    const { result } = renderHook(() => useSideNavTreeDepth(), { wrapper });
    expect(result.current).toBe(3);
  });
});

describe("useSideNavTreeParentRef", () => {
  it("returns null by default (no provider)", () => {
    const { result } = renderHook(() => useSideNavTreeParentRef());
    expect(result.current).toBeNull();
  });

  it("returns the parent ref from provider", () => {
    const ref = React.createRef<HTMLElement>();

    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SideNavTreeDepthProvider depth={1} parentTriggerRef={ref}>
        {children}
      </SideNavTreeDepthProvider>
    );

    const { result } = renderHook(() => useSideNavTreeParentRef(), { wrapper });
    expect(result.current).toBe(ref);
  });
});

describe("SideNavTreeDepthProvider", () => {
  it("defaults parentTriggerRef to null when not provided", () => {
    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SideNavTreeDepthProvider depth={2}>{children}</SideNavTreeDepthProvider>
    );

    const { result } = renderHook(() => useSideNavTreeParentRef(), { wrapper });
    expect(result.current).toBeNull();
  });
});
