import React from "react";

type UseResizeObserverOptions<T extends Element> = {
  ref: React.RefObject<T | null | undefined> | undefined;
  box?: ResizeObserverBoxOptions;
  onResize: () => void;
};

/**
 * Calls `onResize` when the element behind `ref` resizes. Falls back to
 * `window` `resize` events where `ResizeObserver` is unavailable.
 * @internal
 */
export function useResizeObserver<T extends Element>({
  ref,
  box,
  onResize,
}: UseResizeObserverOptions<T>) {
  const onResizeRef = React.useRef(onResize);
  React.useLayoutEffect(() => {
    onResizeRef.current = onResize;
  });

  React.useEffect(() => {
    const element = ref?.current;
    if (!element) return;

    const handleResize = () => onResizeRef.current();

    if (typeof window.ResizeObserver === "undefined") {
      window.addEventListener("resize", handleResize, false);
      return () => window.removeEventListener("resize", handleResize, false);
    }

    const observer = new window.ResizeObserver(entries => {
      if (entries.length) handleResize();
    });
    observer.observe(element, { box });
    return () => observer.disconnect();
  }, [ref, box]);
}
