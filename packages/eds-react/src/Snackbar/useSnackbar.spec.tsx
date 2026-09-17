import React from "react";
import { renderHook } from "@testing-library/react";
import { useSnackbar } from "./useSnackbar";
import { SnackbarContext, type SnackbarStatus } from "./SnackbarContext";

describe("useSnackbar", () => {
  it("throws when used outside SnackbarProvider", () => {
    // Match the exact error message as a regex so an unrelated error (import
    // failure, runtime bug) would not silently satisfy the assertion.
    expect(() => renderHook(() => useSnackbar())).toThrow(
      /^`useSnackbar\(\)` must be used within a `<SnackbarProvider \/>`$/
    );
  });

  it("returns the context value when inside a provider", () => {
    const mockContext: SnackbarStatus = {
      neutral: jest.fn(() => "1"),
      success: jest.fn(() => "2"),
      warning: jest.fn(() => "3"),
      critical: jest.fn(() => "4"),
    };

    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <SnackbarContext.Provider value={mockContext}>
        {children}
      </SnackbarContext.Provider>
    );

    const { result } = renderHook(() => useSnackbar(), { wrapper });

    expect(result.current).toBe(mockContext);
    expect(result.current.neutral).toBeDefined();
    expect(result.current.success).toBeDefined();
    expect(result.current.warning).toBeDefined();
    expect(result.current.critical).toBeDefined();
  });
});
