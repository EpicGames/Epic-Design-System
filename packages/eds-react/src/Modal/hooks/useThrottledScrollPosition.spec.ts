import { renderHook, act } from "@testing-library/react";
import { useThrottledScrollPosition } from "./useThrottledScrollPosition";

jest.useFakeTimers();

describe("useThrottledScrollPosition", () => {
  beforeEach(() => {
    jest.clearAllTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it("executes callback immediately on first call", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    act(() => {
      result.current("top");
    });

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith("top");
  });

  it("throttles subsequent calls within delay period", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    act(() => {
      result.current("top");
      result.current("middle");
      result.current("bottom");
    });

    // Only first call should execute immediately
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith("top");

    // Fast forward time
    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Last call should execute after delay
    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenCalledWith("bottom");
  });

  it("executes immediately when enough time has passed", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    act(() => {
      result.current("top");
    });

    expect(callback).toHaveBeenCalledTimes(1);

    // Fast forward past the delay
    act(() => {
      jest.advanceTimersByTime(150);
    });

    act(() => {
      result.current("middle");
    });

    // Should execute immediately since enough time passed
    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenCalledWith("middle");
  });

  it("clears pending timeout when new call comes in", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    act(() => {
      result.current("top");
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      result.current("middle");
      jest.advanceTimersByTime(50);
      result.current("bottom"); // This should clear the "middle" timeout
    });

    act(() => {
      jest.advanceTimersByTime(50); // Total 100ms from first throttled call
    });

    // Should have "top" (immediate), and "bottom" (throttled)
    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenNthCalledWith(1, "top");
    expect(callback).toHaveBeenNthCalledWith(2, "bottom");
  });

  it("respects custom delay", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 200)
    );

    act(() => {
      result.current("top");
      result.current("middle");
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Should not have called yet (delay is 200ms)
    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Now it should have called
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("uses default delay of 100ms when not specified", () => {
    const callback = jest.fn();
    const { result } = renderHook(() => useThrottledScrollPosition(callback));

    act(() => {
      result.current("top");
      result.current("middle");
    });

    expect(callback).toHaveBeenCalledTimes(1);

    act(() => {
      jest.advanceTimersByTime(100);
    });

    expect(callback).toHaveBeenCalledTimes(2);
  });

  it("memoizes the throttled function", () => {
    const callback = jest.fn();
    const { result, rerender } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    const firstFunc = result.current;
    rerender();
    const secondFunc = result.current;

    expect(firstFunc).toBe(secondFunc);
  });

  it("updates memoized function when callback changes", () => {
    const callback1 = jest.fn();
    const callback2 = jest.fn();

    const { result, rerender } = renderHook(
      ({ callback }) => useThrottledScrollPosition(callback, 100),
      { initialProps: { callback: callback1 } }
    );

    act(() => {
      result.current("top");
    });

    expect(callback1).toHaveBeenCalledTimes(1);
    expect(callback2).toHaveBeenCalledTimes(0);

    rerender({ callback: callback2 });

    act(() => {
      jest.advanceTimersByTime(150);
      result.current("middle");
    });

    expect(callback1).toHaveBeenCalledTimes(1);
    expect(callback2).toHaveBeenCalledTimes(1);
  });

  it("updates memoized function when delay changes", () => {
    const callback = jest.fn();

    const { result, rerender } = renderHook(
      ({ delay }) => useThrottledScrollPosition(callback, delay),
      { initialProps: { delay: 100 } }
    );

    const firstFunc = result.current;

    rerender({ delay: 200 });

    const secondFunc = result.current;

    expect(firstFunc).not.toBe(secondFunc);
  });

  it("handles multiple rapid calls correctly", () => {
    const callback = jest.fn();
    const { result } = renderHook(() =>
      useThrottledScrollPosition(callback, 100)
    );

    act(() => {
      result.current("top");
      result.current("middle");
      result.current("bottom");
      result.current("top");
      result.current("middle");
    });

    // Only first call executes immediately
    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback).toHaveBeenCalledWith("top");

    act(() => {
      jest.advanceTimersByTime(100);
    });

    // Last call should execute
    expect(callback).toHaveBeenCalledTimes(2);
    expect(callback).toHaveBeenCalledWith("middle");
  });
});
