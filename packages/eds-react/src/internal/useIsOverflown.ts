import React from "react";

/** Which axis to measure overflow on. */
export type OverflowAxis = "block" | "inline";

export type IsOverflownOptions = {
  /**
   * Axis to measure. `"block"` (the default) compares
   * `scrollHeight`/`clientHeight`; `"inline"` compares
   * `scrollWidth`/`clientWidth`.
   */
  axis?: OverflowAxis;
  /**
   * Extra elements to feed the `ResizeObserver`, in addition to the measured
   * element itself.
   *
   * A `ResizeObserver` on the scroll container alone never fires when the
   * *content* grows while the container's own border box stays the same size —
   * the common case for a data table gaining rows or a widening cell. Passing
   * the content element here makes those changes re-measure.
   */
  observe?: Array<React.RefObject<HTMLElement | null>>;
};

/**
 * Tracks whether the referenced element overflows on the given axis, keeping
 * the result up to date via a `ResizeObserver`.
 */
export const useIsOverflown = (
  ref: React.RefObject<HTMLElement | null>,
  options?: IsOverflownOptions
) => {
  const [isOverflown, setIsOverflown] = React.useState<boolean>(false);
  const axis = options?.axis ?? "block";

  // Held in a ref so callers can pass a fresh array literal
  // (`observe: [tableRef]`) without rebuilding the observer on every render.
  const observeRef = React.useRef(options?.observe);
  React.useEffect(() => {
    observeRef.current = options?.observe;
  });

  React.useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const measure = () => {
      setIsOverflown(hasOverflow(ref, { axis }));
    };

    // Initial measurement
    measure();

    // Use ResizeObserver to detect content size changes
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(element);
    for (const extraRef of observeRef.current ?? []) {
      const extraElement = extraRef?.current;
      if (extraElement && extraElement !== element) {
        resizeObserver.observe(extraElement);
      }
    }

    return () => resizeObserver.disconnect();
  }, [ref, axis]);

  return isOverflown;
};

export const hasOverflow = (
  ref: React.RefObject<HTMLElement | null>,
  options?: Pick<IsOverflownOptions, "axis">
) => {
  const element = ref?.current;
  if (!element) return false;

  // `scrollWidth` is rounded to an integer while `clientWidth` can be
  // fractional, so a sub-pixel difference would otherwise report permanent
  // overflow on fractional-width layouts. Allow 1px of slack.
  return (options?.axis ?? "block") === "inline"
    ? element.scrollWidth - element.clientWidth > 1
    : element.scrollHeight > element.clientHeight;
};
