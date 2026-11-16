import React from "react";
import { renderHook } from "@testing-library/react";
import {
  useSideNavContext,
  useSideNavNavigationContext,
  SideNavContext,
  SideNavNavigationContext,
} from "./useSideNavContext";

describe("useSideNavContext", () => {
  it("throws when used outside SideNavRoot", () => {
    expect(() => renderHook(() => useSideNavContext())).toThrow(
      "SideNav context components must be used within SideNavRoot"
    );
  });

  it("returns context value when inside SideNavRoot", () => {
    const mockContext = { variant: "default" as const, size: "md" as const };

    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SideNavContext.Provider value={mockContext}>
        {children}
      </SideNavContext.Provider>
    );

    const { result } = renderHook(() => useSideNavContext(), { wrapper });
    expect(result.current.variant).toBe("default");
    expect(result.current.size).toBe("md");
  });
});

describe("useSideNavNavigationContext", () => {
  it("throws when used outside SideNavRoot", () => {
    expect(() => renderHook(() => useSideNavNavigationContext())).toThrow(
      "SideNav navigation components must be used within SideNavRoot"
    );
  });

  it("returns context value when inside provider", () => {
    const mockContext = {
      activeItemIndex: 0,
      setActiveItemIndex: jest.fn(),
      initializeActiveItem: jest.fn(),
      getNextItemIndex: jest.fn(() => 1),
      navId: "nav-1",
    };

    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SideNavNavigationContext.Provider value={mockContext}>
        {children}
      </SideNavNavigationContext.Provider>
    );

    const { result } = renderHook(() => useSideNavNavigationContext(), {
      wrapper,
    });
    expect(result.current.activeItemIndex).toBe(0);
    expect(result.current.navId).toBe("nav-1");
  });
});
