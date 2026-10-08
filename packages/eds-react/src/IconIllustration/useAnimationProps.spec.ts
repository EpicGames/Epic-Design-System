import { renderHook, act } from "@testing-library/react";
import { useAnimationProps } from "./useAnimationProps";

// Mock usePrefersReducedMotion
jest.mock("../internal/usePrefersReducedMotion", () => ({
  usePrefersReducedMotion: jest.fn(() => false),
}));

/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports */
const {
  usePrefersReducedMotion,
} = require("../internal/usePrefersReducedMotion");
/* eslint-enable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-require-imports */

describe("useAnimationProps", () => {
  beforeEach(() => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    usePrefersReducedMotion.mockReturnValue(false);
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns className, onTransitionEnd, and style", () => {
    const { result } = renderHook(() =>
      useAnimationProps({
        transforms: ["rotate(10deg)", "rotate(-10deg)"],
      })
    );
    expect(result.current).toHaveProperty("className");
    expect(result.current).toHaveProperty("onTransitionEnd");
    expect(result.current).toHaveProperty("style");
  });

  it("returns empty style when not animating", () => {
    const { result } = renderHook(() =>
      useAnimationProps({
        animate: false,
        transforms: ["rotate(10deg)", "rotate(-10deg)"],
      })
    );
    expect(result.current.style).toEqual({});
  });

  it("starts animation when animate is set to true", () => {
    const { result, rerender } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: false } }
    );

    expect(result.current.style).toEqual({});

    rerender({ animate: true });

    // The animation step is triggered async via setTimeout
    act(() => {
      jest.runAllTimers();
    });

    // After starting, style should have transform set
    expect(result.current.style).toEqual(
      expect.objectContaining({
        transform: "rotate(10deg)",
        transitionDuration: "1s", // introDuration default
      })
    );
  });

  it("stops animation when animate is set to false", () => {
    const { result, rerender } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: true } }
    );

    // Start animation
    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.style).toEqual(
      expect.objectContaining({ transform: "rotate(10deg)" })
    );

    // Stop animation
    rerender({ animate: false });
    act(() => {
      jest.runAllTimers();
    });

    // eslint-disable-next-line jest-dom/prefer-to-have-style
    expect(result.current.style.transform).toBe("none");
    // eslint-disable-next-line jest-dom/prefer-to-have-style
    expect(result.current.style.transitionDuration).toBe("1s"); // introDuration for returning to default
  });

  it("cycles through transforms on transitionEnd", () => {
    const { result, rerender: _rerender } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          transforms: ["rotate(10deg)", "rotate(-10deg)", "rotate(5deg)"],
        }),
      { initialProps: { animate: true } }
    );

    // Start
    act(() => {
      jest.runAllTimers();
    });
    expect(result.current.style).toEqual(
      expect.objectContaining({ transform: "rotate(10deg)" })
    );

    // Step via transitionEnd
    act(() => {
      result.current.onTransitionEnd();
    });
    expect(result.current.style).toEqual(
      expect.objectContaining({ transform: "rotate(-10deg)" })
    );
    expect(result.current.style).toEqual(
      expect.objectContaining({ transitionDuration: "2s" })
    ); // duration default

    // Step again
    act(() => {
      result.current.onTransitionEnd();
    });
    expect(result.current.style).toEqual(
      expect.objectContaining({ transform: "rotate(5deg)" })
    );

    // Wrap around
    act(() => {
      result.current.onTransitionEnd();
    });
    expect(result.current.style).toEqual(
      expect.objectContaining({ transform: "rotate(10deg)" })
    );
  });

  it("uses custom duration", () => {
    const { result } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          duration: "3s",
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: true } }
    );

    act(() => {
      jest.runAllTimers();
    });

    // First step uses introDuration
    act(() => {
      result.current.onTransitionEnd();
    });

    expect(result.current.style).toEqual(
      expect.objectContaining({ transitionDuration: "3s" })
    );
  });

  it("uses custom introDuration", () => {
    const { result } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          introDuration: "0.5s",
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: true } }
    );

    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.style).toEqual(
      expect.objectContaining({ transitionDuration: "0.5s" })
    );
  });

  it("uses delayStart for the first animation step", () => {
    const { result } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          delayStart: "500ms",
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: true } }
    );

    act(() => {
      jest.runAllTimers();
    });

    expect(result.current.style).toEqual(
      expect.objectContaining({ transitionDelay: "500ms" })
    );
  });

  it("does not use delay for subsequent steps", () => {
    const { result } = renderHook(
      ({ animate }) =>
        useAnimationProps({
          animate,
          delayStart: "500ms",
          transforms: ["rotate(10deg)", "rotate(-10deg)"],
        }),
      { initialProps: { animate: true } }
    );

    act(() => {
      jest.runAllTimers();
    });
    expect(result.current.style).toEqual(
      expect.objectContaining({ transitionDelay: "500ms" })
    );

    act(() => {
      result.current.onTransitionEnd();
    });
    expect(result.current.style.transitionDelay).toBeUndefined();
  });

  it("respects prefers-reduced-motion", () => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    usePrefersReducedMotion.mockReturnValue(true);

    const { result } = renderHook(() =>
      useAnimationProps({
        animate: true,
        transforms: ["rotate(10deg)", "rotate(-10deg)"],
      })
    );

    act(() => {
      jest.runAllTimers();
    });

    // Should not animate
    expect(result.current.style).toEqual({});
  });

  it("does nothing when transitionEnd fires while not animating", () => {
    const { result } = renderHook(() =>
      useAnimationProps({
        animate: false,
        transforms: ["rotate(10deg)", "rotate(-10deg)"],
      })
    );

    // Calling onTransitionEnd should not crash and should keep style empty
    act(() => {
      result.current.onTransitionEnd();
    });
    expect(result.current.style).toEqual({});
  });
});
