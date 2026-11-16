import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { Direction } from "./direction";

type MeasurementConfig<T extends HTMLElement, U extends HTMLElement> = {
  calculateStyles: (
    container: T,
    activeElement: U,
    direction: Direction
  ) => Record<string, string | number>;
  /**
   * Reading direction, from the caller's own direction source, so the
   * indicator and the rest of the component always agree.
   */
  dir: Direction;
};

export function useAnimateSelected<
  T extends HTMLElement,
  U extends HTMLElement,
>({ calculateStyles, dir }: MeasurementConfig<T, U>) {
  const [elementStyle, setElementStyle] = useState<
    Record<string, string | number>
  >({});
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<T>(null);
  const activeElementRef = useRef<U>(null);
  const animatedElementRef = useRef<T | null>(null);
  const previousElementRef = useRef<U | null>(null);

  const updateElement = useCallback(() => {
    if (!containerRef.current || !activeElementRef.current) return;

    const container = containerRef.current;
    const activeElement = activeElementRef.current;

    // Skipping animation on initial render but still updating the element style to be ready for animation
    // Animating only if the active element has changed and is visible
    if (
      previousElementRef.current?.checkVisibility?.() &&
      activeElementRef.current?.checkVisibility?.() &&
      previousElementRef.current !== activeElementRef.current
    ) {
      setIsAnimating(true);
    }
    previousElementRef.current = activeElement;

    requestAnimationFrame(() => {
      const newStyles = calculateStyles(container, activeElement, dir);
      setElementStyle(newStyles);
    });
  }, [calculateStyles, dir]);

  useEffect(() => {
    if (!animatedElementRef.current) return;

    const element = animatedElementRef.current;

    const handleTransitionEnd = () => {
      setIsAnimating(false);
    };

    element.addEventListener("transitionend", handleTransitionEnd);
    return () => {
      element.removeEventListener("transitionend", handleTransitionEnd);
    };
  }, [activeElementRef]);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const observer = new MutationObserver(updateElement);
    const container = containerRef.current;

    if (container) {
      observer.observe(container, {
        attributes: true,
        childList: true,
        subtree: true,
      });
    }

    return () => {
      observer.disconnect();
    };
  }, [containerRef, updateElement]);

  return {
    containerRef,
    activeElementRef,
    animatedElementRef,
    elementStyle,
    isAnimating,
  };
}
