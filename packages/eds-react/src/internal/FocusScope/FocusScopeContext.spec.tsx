import React from "react";
import { renderHook, screen } from "@testing-library/react";
import { FOCUS_SCOPE_ATTRIBUTE } from "./consts";
import { FocusScopeContext, FocusScopeProvider } from "./FocusScopeContext";

const harness = {
  get scope() {
    return screen.getByTestId("scope");
  },
};

const FocusScope: React.FC<React.PropsWithChildren> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  return (
    <FocusScopeProvider scopeRef={ref}>
      <div ref={ref} data-testid="scope">
        <p>Context</p>
        {children}
      </div>
    </FocusScopeProvider>
  );
};

describe("<FocusScope />: FocusScopeContext", () => {
  it("passes initial props and handles scope attributes and mutation", () => {
    const { result } = renderHook(() => React.useContext(FocusScopeContext), {
      wrapper: FocusScope,
    });

    const { scopeRef, cacheRef, focusRef } = result.current;

    expect(scopeRef.current).toBe(harness.scope);
    expect(scopeRef.current).toHaveAttribute(FOCUS_SCOPE_ATTRIBUTE);
    expect(cacheRef.current.size).toBe(0);
    expect(focusRef.current).toBe(false);
  });

  it("returns default context values when used without a provider", () => {
    const { result } = renderHook(() => React.useContext(FocusScopeContext));

    expect(result.current.scopeRef.current).toBeNull();
    expect(result.current.focusRef.current).toBe(false);
    // Default cacheRef getter creates a new Map each time
    expect(result.current.cacheRef.current).toBeInstanceOf(Map);
    expect(result.current.cacheRef.current.size).toBe(0);
  });
});
