import React from "react";
import { renderHook } from "@testing-library/react";
import {
  useModalContext,
  ModalContext,
  type ModalContextValue,
} from "./ModalContext";

describe("useModalContext", () => {
  it("returns fallback context and logs error when used outside Modal", () => {
    const consoleSpy = jest.spyOn(console, "error").mockImplementation();

    const { result } = renderHook(() => useModalContext());

    expect(result.current.scrollPosition).toBe("none");
    expect(result.current.isOverflown).toBe(false);
    expect(result.current.generatedId).toBe("");
    expect(typeof result.current.setScrollPosition).toBe("function");
    expect(typeof result.current.setIsOverflown).toBe("function");

    // Fallback functions should not throw
    result.current.setScrollPosition("bottom");
    result.current.setIsOverflown(true);

    expect(consoleSpy).toHaveBeenCalledWith(
      "ModalContext:",
      expect.arrayContaining([
        expect.stringContaining("must be used within a `Modal` component"),
      ])
    );
    consoleSpy.mockRestore();
  });

  it("returns actual context when inside a Modal provider", () => {
    const mockContext: ModalContextValue = {
      scrollPosition: "top",
      isOverflown: true,
      generatedId: "test-id",
      setScrollPosition: jest.fn(),
      setIsOverflown: jest.fn(),
    };

    const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
      <ModalContext.Provider value={mockContext}>
        {children}
      </ModalContext.Provider>
    );

    const { result } = renderHook(() => useModalContext(), { wrapper });

    expect(result.current.scrollPosition).toBe("top");
    expect(result.current.isOverflown).toBe(true);
    expect(result.current.generatedId).toBe("test-id");
    expect(result.current.setScrollPosition).toBe(
      mockContext.setScrollPosition
    );
    expect(result.current.setIsOverflown).toBe(mockContext.setIsOverflown);
  });
});
