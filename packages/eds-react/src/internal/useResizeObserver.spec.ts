import { renderHook } from "@testing-library/react";
import { useResizeObserver } from "./useResizeObserver";

describe("useResizeObserver", () => {
  const originalResizeObserver = window.ResizeObserver;
  afterEach(() => {
    window.ResizeObserver = originalResizeObserver;
  });

  it("observes the element and calls onResize, then disconnects on unmount", () => {
    let trigger: ResizeObserverCallback = () => {};
    const observe = jest.fn();
    const disconnect = jest.fn();
    window.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) {
        trigger = cb;
      }
      observe = observe;
      disconnect = disconnect;
      unobserve = jest.fn();
    };

    const element = document.createElement("div");
    const onResize = jest.fn();
    const { unmount } = renderHook(() =>
      useResizeObserver({ ref: { current: element }, onResize })
    );
    expect(observe).toHaveBeenCalledWith(element, { box: undefined });

    trigger([{} as ResizeObserverEntry], {} as ResizeObserver);
    expect(onResize).toHaveBeenCalledTimes(1);

    unmount();
    expect(disconnect).toHaveBeenCalled();
  });

  it("falls back to window resize without ResizeObserver", () => {
    // @ts-expect-error simulate an environment without ResizeObserver
    delete window.ResizeObserver;
    const onResize = jest.fn();
    const { unmount } = renderHook(() =>
      useResizeObserver({
        ref: { current: document.createElement("div") },
        onResize,
      })
    );
    window.dispatchEvent(new Event("resize"));
    expect(onResize).toHaveBeenCalledTimes(1);

    unmount();
    window.dispatchEvent(new Event("resize"));
    expect(onResize).toHaveBeenCalledTimes(1);
  });
});
