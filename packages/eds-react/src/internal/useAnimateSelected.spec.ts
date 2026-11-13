import { renderHook, act } from "@testing-library/react";
import { useAnimateSelected } from "./useAnimateSelected";

// Capture ALL MutationObserver callbacks so we can invoke them manually
const mutationObserverCallbacks: MutationCallback[] = [];
const mockObserve = jest.fn();
const mockDisconnect = jest.fn();

const originalMutationObserver = global.MutationObserver;
beforeAll(() => {
  global.MutationObserver = class {
    callback: MutationCallback;
    constructor(cb: MutationCallback) {
      this.callback = cb;
      mutationObserverCallbacks.push(cb);
    }
    observe = mockObserve;
    // On disconnect, remove this observer's callback from the shared array so
    // `triggerLatestMutationObserver` never fires a stale callback from a
    // cleaned-up effect. The jest.fn spy remains for observability.
    disconnect = () => {
      mockDisconnect();
      const idx = mutationObserverCallbacks.indexOf(this.callback);
      if (idx !== -1) mutationObserverCallbacks.splice(idx, 1);
    };
    takeRecords = () => [];
  };
});
afterAll(() => {
  // Restore the real MutationObserver so the stub cannot leak to other spec
  // files sharing the same Jest worker.
  global.MutationObserver = originalMutationObserver;
});

function triggerLatestMutationObserver() {
  const cb = mutationObserverCallbacks[mutationObserverCallbacks.length - 1];
  if (cb) cb([], {} as MutationObserver);
}

describe("useAnimateSelected", () => {
  beforeEach(() => {
    mutationObserverCallbacks.length = 0;
    mockObserve.mockClear();
    mockDisconnect.mockClear();
  });

  it("returns refs and default state", () => {
    const calculateStyles = jest.fn(() => ({ width: "100px" }));
    const { result } = renderHook(() =>
      useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      })
    );

    expect(result.current.containerRef).toBeDefined();
    expect(result.current.activeElementRef).toBeDefined();
    expect(result.current.animatedElementRef).toBeDefined();
    expect(result.current.elementStyle).toEqual({});
    expect(result.current.isAnimating).toBe(false);
  });

  it("does not animate on initial render (no previous element)", () => {
    const calculateStyles = jest.fn(() => ({ width: "100px" }));

    const { result } = renderHook(() =>
      useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      })
    );

    expect(result.current.isAnimating).toBe(false);
  });

  it("handles case when containerRef is null (useLayoutEffect returns early)", () => {
    const calculateStyles = jest.fn(() => ({ width: "100px" }));

    const { result } = renderHook(() =>
      useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      })
    );

    // containerRef.current is null: the useLayoutEffect must NOT register
    // a MutationObserver (so mockObserve stays unused) and calculateStyles
    // must never be invoked. Both assertions together prove the early
    // return, without `mockObserve` the first assertion would be trivially
    // true even with a bug.
    expect(mockObserve).not.toHaveBeenCalled();
    expect(calculateStyles).not.toHaveBeenCalled();
    // isAnimating stays false because no active/previous elements were
    // observed.
    expect(result.current.isAnimating).toBe(false);
  });

  it("sets isAnimating when previous and active elements are both visible and different", () => {
    const calculateStyles = jest.fn(() => ({
      width: "80px",
      transform: "translateX(0px)",
    }));

    const container = document.createElement("div");
    const firstButton = document.createElement("button");
    const secondButton = document.createElement("button");
    firstButton.checkVisibility = () => true;
    secondButton.checkVisibility = () => true;

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // Set refs immediately so the useLayoutEffect picks them up
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });

    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = firstButton;

    // First mutation: sets previousElementRef = firstButton
    act(() => {
      triggerLatestMutationObserver();
    });

    // Change active element to secondButton
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = secondButton;

    // Second mutation: both visible and different => isAnimating = true
    act(() => {
      triggerLatestMutationObserver();
    });

    expect(result.current.isAnimating).toBe(true);
  });

  it("does not set isAnimating when previousElement has no checkVisibility", () => {
    const calculateStyles = jest.fn(() => ({ width: "80px" }));

    const container = document.createElement("div");
    const firstButton = document.createElement("button");
    const secondButton = document.createElement("button");
    // No checkVisibility on firstButton
    secondButton.checkVisibility = () => true;

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });

    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = firstButton;

    act(() => {
      triggerLatestMutationObserver();
    });

    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = secondButton;

    act(() => {
      triggerLatestMutationObserver();
    });

    expect(result.current.isAnimating).toBe(false);
  });

  it("does not set isAnimating when active element is the same as previous", () => {
    const calculateStyles = jest.fn(() => ({ width: "80px" }));

    const container = document.createElement("div");
    const button = document.createElement("button");
    button.checkVisibility = () => true;

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });

    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = button;

    // First call sets previous = button
    act(() => {
      triggerLatestMutationObserver();
    });

    // Second call: same element => no animation
    act(() => {
      triggerLatestMutationObserver();
    });

    expect(result.current.isAnimating).toBe(false);
  });

  it("calls calculateStyles via requestAnimationFrame and updates elementStyle", () => {
    const mockRAF = (
      jest.spyOn(window, "requestAnimationFrame") as jest.SpyInstance
    ).mockImplementation((cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });

    const calculateStyles = jest.fn(() => ({
      width: "120px",
      transform: "translateX(30px)",
    }));

    const container = document.createElement("div");
    const button = document.createElement("button");

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });

    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = button;

    act(() => {
      triggerLatestMutationObserver();
    });

    expect(calculateStyles).toHaveBeenCalledWith(container, button, "ltr");
    expect(result.current.elementStyle).toEqual({
      width: "120px",
      transform: "translateX(30px)",
    });

    mockRAF.mockRestore();
  });

  it("passes the caller's dir to calculateStyles", () => {
    const mockRAF = (
      jest.spyOn(window, "requestAnimationFrame") as jest.SpyInstance
    ).mockImplementation((cb: FrameRequestCallback) => {
      cb(0);
      return 0;
    });
    const calculateStyles = jest.fn(() => ({ width: "120px" }));
    const container = document.createElement("div");
    const button = document.createElement("button");

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "rtl",
      });
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = button;

    act(() => {
      triggerLatestMutationObserver();
    });

    expect(calculateStyles).toHaveBeenCalledWith(container, button, "rtl");
    mockRAF.mockRestore();
  });

  it("sets isAnimating to false on transitionend event", () => {
    const calculateStyles = jest.fn(() => ({ width: "80px" }));
    const animatedDiv = document.createElement("div");
    const container = document.createElement("div");
    const firstButton = document.createElement("button");
    const secondButton = document.createElement("button");
    firstButton.checkVisibility = () => true;
    secondButton.checkVisibility = () => true;

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // Assign refs during render so useEffect/useLayoutEffect can see them.
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      // @ts-expect-error Assign ref
      hook.animatedElementRef.current = animatedDiv;
      return hook;
    });

    // First mutation with firstButton sets previousElementRef
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = firstButton;
    act(() => {
      triggerLatestMutationObserver();
    });

    // Change to secondButton: both visible and different => isAnimating = true
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = secondButton;
    act(() => {
      triggerLatestMutationObserver();
    });

    expect(result.current.isAnimating).toBe(true);

    // The transitionend listener is attached. Dispatch the event.
    act(() => {
      animatedDiv.dispatchEvent(new Event("transitionend"));
    });

    expect(result.current.isAnimating).toBe(false);
  });

  it("handles animatedElementRef being null in transitionend effect", () => {
    const calculateStyles = jest.fn(() => ({
      width: "80px",
      transform: "translateX(0px)",
    }));
    const container = document.createElement("div");
    const firstButton = document.createElement("button");
    const secondButton = document.createElement("button");
    firstButton.checkVisibility = () => true;
    secondButton.checkVisibility = () => true;

    const { result } = renderHook(() => {
      const hook = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
        calculateStyles,
        dir: "ltr",
      });
      // containerRef is assigned but animatedElementRef is intentionally
      // left null, the transitionend effect must early-return without
      // throwing and isAnimating must stay in sync.
      // @ts-expect-error Assign ref
      hook.containerRef.current = container;
      return hook;
    });

    // Drive the hook into the animating branch first, then dispatch a
    // transitionend on a detached element (the listener is bound to the
    // null animatedElementRef.current and should be a no-op).
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = firstButton;
    act(() => {
      triggerLatestMutationObserver();
    });
    // @ts-expect-error Assign ref
    result.current.activeElementRef.current = secondButton;
    act(() => {
      triggerLatestMutationObserver();
    });
    expect(result.current.isAnimating).toBe(true);

    // Dispatching transitionend on an orphan element must not throw, and
    // isAnimating must remain true because there is no listener attached.
    const orphan = document.createElement("div");
    expect(() => {
      act(() => {
        orphan.dispatchEvent(new Event("transitionend"));
      });
    }).not.toThrow();
    expect(result.current.isAnimating).toBe(true);
  });
});
