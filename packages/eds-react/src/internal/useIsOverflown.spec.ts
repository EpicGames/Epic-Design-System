import { renderHook } from "@testing-library/react";
import { useIsOverflown, hasOverflow } from "./useIsOverflown";

// Mock ResizeObserver. Save the original so the stub is restored in afterAll
// and cannot leak to other spec files sharing the same Jest worker.
const mockObserve = jest.fn();
const mockDisconnect = jest.fn();
const originalResizeObserver = global.ResizeObserver;
beforeAll(() => {
  global.ResizeObserver = class {
    observe = mockObserve;
    disconnect = mockDisconnect;
    unobserve = jest.fn();
  };
});
afterAll(() => {
  global.ResizeObserver = originalResizeObserver;
});

/** jsdom reports 0 for every scroll/client dimension, so stub them. */
const elementWith = (dimensions: Partial<Record<string, number>>) => {
  const el = document.createElement("div");
  for (const [key, value] of Object.entries(dimensions)) {
    Object.defineProperty(el, key, { value });
  }
  return el;
};

describe("hasOverflow", () => {
  it("returns false when ref is null", () => {
    const ref = { current: null };
    expect(hasOverflow(ref)).toBe(false);
  });

  it("returns true when scrollHeight > clientHeight", () => {
    const el = elementWith({ scrollHeight: 200, clientHeight: 100 });
    const ref = { current: el };
    expect(hasOverflow(ref)).toBe(true);
  });

  it("returns false when scrollHeight <= clientHeight", () => {
    const el = elementWith({ scrollHeight: 100, clientHeight: 100 });
    const ref = { current: el };
    expect(hasOverflow(ref)).toBe(false);
  });

  it("measures the block axis by default", () => {
    // Overflows on the inline axis only, so the default (block) must be false.
    const el = elementWith({
      scrollHeight: 100,
      clientHeight: 100,
      scrollWidth: 500,
      clientWidth: 100,
    });
    const ref = { current: el };
    expect(hasOverflow(ref)).toBe(false);
    expect(hasOverflow(ref, { axis: "block" })).toBe(false);
  });

  it("returns true on the inline axis when scrollWidth exceeds clientWidth", () => {
    const el = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const ref = { current: el };
    expect(hasOverflow(ref, { axis: "inline" })).toBe(true);
  });

  it("returns false on the inline axis when the content fits", () => {
    const el = elementWith({ scrollWidth: 100, clientWidth: 100 });
    const ref = { current: el };
    expect(hasOverflow(ref, { axis: "inline" })).toBe(false);
  });

  it("ignores a sub-pixel inline difference (1px tolerance)", () => {
    // `scrollWidth` is rounded to an integer while `clientWidth` can be
    // fractional, so a 1px gap must not be reported as overflow.
    const el = elementWith({ scrollWidth: 101, clientWidth: 100.4 });
    const ref = { current: el };
    expect(hasOverflow(ref, { axis: "inline" })).toBe(false);
  });

  it("reports inline overflow once it exceeds the tolerance", () => {
    const el = elementWith({ scrollWidth: 102, clientWidth: 100 });
    const ref = { current: el };
    expect(hasOverflow(ref, { axis: "inline" })).toBe(true);
  });

  it("does not measure the inline axis when asked for the block axis", () => {
    const el = elementWith({
      scrollHeight: 300,
      clientHeight: 100,
      scrollWidth: 100,
      clientWidth: 100,
    });
    const ref = { current: el };
    expect(hasOverflow(ref, { axis: "inline" })).toBe(false);
    expect(hasOverflow(ref, { axis: "block" })).toBe(true);
  });
});

describe("useIsOverflown", () => {
  beforeEach(() => {
    mockObserve.mockClear();
    mockDisconnect.mockClear();
  });

  it("returns false when ref.current is null", () => {
    const ref = { current: null };
    const { result } = renderHook(() => useIsOverflown(ref));
    expect(result.current).toBe(false);
  });

  it("returns true when element has overflow", () => {
    const el = elementWith({ scrollHeight: 200, clientHeight: 100 });
    const ref = { current: el };

    const { result } = renderHook(() => useIsOverflown(ref));
    expect(result.current).toBe(true);
  });

  it("returns false when element does not have overflow", () => {
    const el = elementWith({ scrollHeight: 100, clientHeight: 100 });
    const ref = { current: el };

    const { result } = renderHook(() => useIsOverflown(ref));
    expect(result.current).toBe(false);
  });

  it("observes the element with ResizeObserver", () => {
    const el = elementWith({ scrollHeight: 100, clientHeight: 100 });
    const ref = { current: el };

    renderHook(() => useIsOverflown(ref));
    expect(mockObserve).toHaveBeenCalledWith(el);
  });

  it("disconnects ResizeObserver on unmount", () => {
    const el = elementWith({ scrollHeight: 100, clientHeight: 100 });
    const ref = { current: el };

    const { unmount } = renderHook(() => useIsOverflown(ref));
    unmount();
    expect(mockDisconnect).toHaveBeenCalled();
  });

  it("measures the block axis by default (unchanged for existing callers)", () => {
    const el = elementWith({
      scrollHeight: 100,
      clientHeight: 100,
      scrollWidth: 500,
      clientWidth: 100,
    });
    const ref = { current: el };

    const { result } = renderHook(() => useIsOverflown(ref));
    expect(result.current).toBe(false);
  });

  it("measures the inline axis when asked", () => {
    const el = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const ref = { current: el };

    const { result } = renderHook(() =>
      useIsOverflown(ref, { axis: "inline" })
    );
    expect(result.current).toBe(true);
  });

  it("returns false on the inline axis when the content fits", () => {
    const el = elementWith({ scrollWidth: 100, clientWidth: 100 });
    const ref = { current: el };

    const { result } = renderHook(() =>
      useIsOverflown(ref, { axis: "inline" })
    );
    expect(result.current).toBe(false);
  });

  it("also observes the extra elements passed via `observe`", () => {
    const region = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const content = elementWith({});
    const regionRef = { current: region };
    const contentRef = { current: content };

    renderHook(() =>
      useIsOverflown(regionRef, { axis: "inline", observe: [contentRef] })
    );

    expect(mockObserve).toHaveBeenCalledWith(region);
    expect(mockObserve).toHaveBeenCalledWith(content);
    expect(mockObserve).toHaveBeenCalledTimes(2);
  });

  it("skips empty entries in `observe`", () => {
    const region = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const regionRef = { current: region };

    renderHook(() =>
      useIsOverflown(regionRef, {
        axis: "inline",
        observe: [{ current: null }],
      })
    );

    expect(mockObserve).toHaveBeenCalledTimes(1);
    expect(mockObserve).toHaveBeenCalledWith(region);
  });

  it("does not observe the same element twice when `observe` repeats it", () => {
    const region = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const regionRef = { current: region };

    renderHook(() =>
      useIsOverflown(regionRef, { axis: "inline", observe: [regionRef] })
    );

    expect(mockObserve).toHaveBeenCalledTimes(1);
  });

  it("does not rebuild the observer when `observe` is a fresh array each render", () => {
    const region = elementWith({ scrollWidth: 500, clientWidth: 100 });
    const content = elementWith({});
    const regionRef = { current: region };
    const contentRef = { current: content };

    const { rerender } = renderHook(() =>
      // A new options object and a new array on every render, which is what an
      // inline call site produces.
      useIsOverflown(regionRef, { axis: "inline", observe: [contentRef] })
    );
    mockObserve.mockClear();

    rerender();
    rerender();

    expect(mockObserve).not.toHaveBeenCalled();
    expect(mockDisconnect).not.toHaveBeenCalled();
  });
});
