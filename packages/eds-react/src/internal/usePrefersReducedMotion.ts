import React from "react";
import { isServer } from "../internal/server";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(
    isServer() ? true : window.matchMedia(reducedMotionQuery).matches
  );

  React.useEffect(() => {
    const mediaQueryList = window.matchMedia(reducedMotionQuery);

    const changeHandler = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);

    mediaQueryList.addEventListener("change", changeHandler);

    return () => mediaQueryList.removeEventListener("change", changeHandler);
  }, []);

  return prefersReducedMotion;
};
