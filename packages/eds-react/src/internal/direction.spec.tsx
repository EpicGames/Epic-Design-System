import React from "react";
import { renderHook } from "@testing-library/react";
import { EDSDirectionProvider, useEDSDirection } from "./direction";

describe("useEDSDirection", () => {
  it("defaults to ltr without a provider", () => {
    const { result } = renderHook(() => useEDSDirection());
    expect(result.current).toBe("ltr");
  });

  it("reads the nearest EDSDirectionProvider", () => {
    const { result } = renderHook(() => useEDSDirection(), {
      wrapper: ({ children }) => (
        <EDSDirectionProvider dir="rtl">{children}</EDSDirectionProvider>
      ),
    });
    expect(result.current).toBe("rtl");
  });

  it("prefers a local direction over the context", () => {
    const { result } = renderHook(() => useEDSDirection("ltr"), {
      wrapper: ({ children }) => (
        <EDSDirectionProvider dir="rtl">{children}</EDSDirectionProvider>
      ),
    });
    expect(result.current).toBe("ltr");
  });
});
