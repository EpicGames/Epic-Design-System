import React from "react";
import { render, screen } from "@testing-library/react";
import { mergeRefs } from "./mergeRefs";

describe("mergeRefs", () => {
  it("returns a lone ref unchanged", () => {
    const ref = React.createRef<HTMLDivElement>();
    expect(mergeRefs(ref)).toBe(ref);
  });

  it("wraps a ref passed with empty slots in a callback ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    const merged = mergeRefs(ref, undefined, null);
    expect(typeof merged).toBe("function");
    const node = document.createElement("div");
    (merged as (n: HTMLDivElement | null) => unknown)(node);
    expect(ref.current).toBe(node);
  });

  it("assigns object refs and calls callback refs, then clears them on unmount", () => {
    const objectRef = React.createRef<HTMLDivElement>();
    const callbackRef = jest.fn();
    const { unmount } = render(
      <div
        data-testid="node"
        ref={mergeRefs<HTMLDivElement>(objectRef, callbackRef)}
      />
    );
    const node = screen.getByTestId("node");
    expect(objectRef.current).toBe(node);
    expect(callbackRef).toHaveBeenLastCalledWith(node);

    unmount();
    expect(objectRef.current).toBeNull();
    expect(callbackRef).toHaveBeenLastCalledWith(null);
  });

  it("runs callback-ref cleanups and resets object refs when a cleanup is returned", () => {
    const objectRef = { current: null as HTMLDivElement | null };
    const cleanup = jest.fn();
    const callbackRef = jest.fn(() => cleanup);
    const merged = mergeRefs<HTMLDivElement>(objectRef, callbackRef);
    const node = document.createElement("div");

    const returned = (merged as (n: HTMLDivElement | null) => unknown)(node);
    expect(objectRef.current).toBe(node);
    expect(typeof returned).toBe("function");

    (returned as () => void)();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(objectRef.current).toBeNull();
  });
});
