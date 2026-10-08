import { renderHook, act } from "@testing-library/react";
import { useTabsScroll } from "./useTabsScroll";

// Helper to create a mock list element with configurable scroll properties
function createMockListElement(
  overrides: Partial<{
    scrollWidth: number;
    clientWidth: number;
    scrollLeft: number;
    offsetWidth: number;
  }> = {}
) {
  const el = document.createElement("div");

  const {
    scrollWidth = 200,
    clientWidth = 200,
    scrollLeft = 0,
    offsetWidth = 200,
  } = overrides;

  Object.defineProperty(el, "scrollWidth", {
    value: scrollWidth,
    configurable: true,
  });
  Object.defineProperty(el, "clientWidth", {
    value: clientWidth,
    configurable: true,
  });
  Object.defineProperty(el, "scrollLeft", {
    value: scrollLeft,
    configurable: true,
    writable: true,
  });
  Object.defineProperty(el, "offsetWidth", {
    value: offsetWidth,
    configurable: true,
  });

  el.scrollBy = jest.fn();
  el.addEventListener = jest.fn();
  el.removeEventListener = jest.fn();

  return el;
}

describe("useTabsScroll", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns default state when listRef is null", () => {
    const listRef = { current: null };
    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    expect(result.current.isOverflown).toBe(false);
    expect(result.current.canScrollStart).toBe(false);
    expect(result.current.canScrollEnd).toBe(false);
  });

  it("detects overflow when scrollWidth > clientWidth + threshold", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      scrollLeft: 0,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    // Trigger the debounced update
    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(true);
    expect(result.current.canScrollEnd).toBe(true);
    expect(result.current.canScrollStart).toBe(false);
  });

  it("detects canScrollStart when scrolled past threshold", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      scrollLeft: 50,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(true);
    expect(result.current.canScrollStart).toBe(true);
    expect(result.current.canScrollEnd).toBe(true);
  });

  it("detects scroll end reached", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      scrollLeft: 300, // At the end (500 - 200 = 300)
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(true);
    expect(result.current.canScrollStart).toBe(true);
    expect(result.current.canScrollEnd).toBe(false);
  });

  it("does not detect overflow when scrollWidth approximately equals clientWidth", () => {
    const el = createMockListElement({
      scrollWidth: 201, // Only 1px over, below OVERFLOW_THRESHOLD of 2
      clientWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(false);
  });

  it("handles RTL scroll direction", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      scrollLeft: -50, // Chrome RTL: negative scrollLeft
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "rtl" }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(true);
    expect(result.current.canScrollStart).toBe(true);
  });

  it("handleScroll scrolls end in LTR (positive multiplier)", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      offsetWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      result.current.handleScroll("end");
    });

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(el.scrollBy).toHaveBeenCalledWith({
      left: 160, // 200 * 0.8
      behavior: "smooth",
    });
  });

  it("handleScroll scrolls start in LTR (negative multiplier)", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      offsetWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      result.current.handleScroll("start");
    });

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(el.scrollBy).toHaveBeenCalledWith({
      left: -160, // -200 * 0.8
      behavior: "smooth",
    });
  });

  it("handleScroll scrolls end in RTL (negative multiplier)", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      offsetWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "rtl" }));

    act(() => {
      result.current.handleScroll("end");
    });

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(el.scrollBy).toHaveBeenCalledWith({
      left: -160, // RTL end = negative
      behavior: "smooth",
    });
  });

  it("handleScroll scrolls start in RTL (positive multiplier)", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      offsetWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "rtl" }));

    act(() => {
      result.current.handleScroll("start");
    });

    // eslint-disable-next-line @typescript-eslint/unbound-method
    expect(el.scrollBy).toHaveBeenCalledWith({
      left: 160, // RTL start = positive
      behavior: "smooth",
    });
  });

  it("handleScroll does nothing when listRef is null", () => {
    const listRef = { current: null };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    expect(() => {
      act(() => {
        result.current.handleScroll("end");
      });
    }).not.toThrow();
  });

  it("clears pending debounce on new updateScrollState call", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
      scrollLeft: 50,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    // Partially advance — debounce (50ms) should NOT have fired yet
    act(() => {
      jest.advanceTimersByTime(25);
    });
    expect(result.current.isOverflown).toBe(false);

    // Trigger another updateScrollState via a scroll event, which clears the
    // pending timeout and restarts the 50ms debounce.
    const calls = (el.addEventListener as jest.Mock).mock.calls as [
      string,
      () => void,
    ][];
    const scrollHandler = calls.find(c => c[0] === "scroll")?.[1] as () => void;
    act(() => {
      scrollHandler();
    });

    // Advance 25ms more (50ms total from start). If the old debounce were NOT
    // cleared, it would have fired by now. State should still be default.
    act(() => {
      jest.advanceTimersByTime(25);
    });
    expect(result.current.isOverflown).toBe(false);

    // Now advance past the new debounce timeout — state should update
    act(() => {
      jest.advanceTimersByTime(50);
    });
    expect(result.current.isOverflown).toBe(true);
  });

  it("handles listRef becoming null during debounce callback", () => {
    const el = createMockListElement({
      scrollWidth: 500,
      clientWidth: 200,
    });
    const listRef = { current: el as HTMLDivElement | null };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    // Set ref to null before debounce fires
    listRef.current = null;

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should remain default state
    expect(result.current.isOverflown).toBe(false);
  });

  it("does not update state when scroll state has not changed", () => {
    const el = createMockListElement({
      scrollWidth: 200,
      clientWidth: 200,
    });
    const listRef = { current: el };

    const { result } = renderHook(() => useTabsScroll({ listRef, dir: "ltr" }));

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Call again - state should not change since nothing overflows
    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(result.current.isOverflown).toBe(false);
  });
});
