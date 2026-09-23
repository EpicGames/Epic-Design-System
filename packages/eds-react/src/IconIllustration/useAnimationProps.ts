"use client";

import React from "react";
import { usePrefersReducedMotion } from "../internal/usePrefersReducedMotion";
import * as cssStyles from "./useAnimationProps.css";

type UseAnimationPropsArgs = {
  animate?: boolean;
  duration?: string;
  delayStart?: string;
  introDuration?: string;
  transforms: string[];
};

export const useAnimationProps = ({
  animate: animateProp = false,
  duration: durationProp = "2s",
  delayStart: delayStartProp,
  introDuration: introDurationProp = "1s",
  transforms: transformsProp,
}: UseAnimationPropsArgs) => {
  const reducedMotion = usePrefersReducedMotion();

  // For the sake of reducing complexity, this data is stored as refs on mount and is never updated.
  const duration = React.useRef(durationProp);
  const delayStart = React.useRef(delayStartProp);
  const introDuration = React.useRef(introDurationProp);
  const transforms = React.useRef(transformsProp);

  // `null` when not animating. Otherwise, point to an index in the `transforms` array
  const transformIndex = React.useRef<number | null>(null);

  const [style, setStyle] = React.useState<React.CSSProperties>({});

  const animate = React.useRef(false);
  React.useEffect(() => {
    animate.current = reducedMotion ? false : animateProp;
    const isAnimated = transformIndex.current !== null;

    // Manually trigger animation sequence when changing between "stopped" to "playing"
    if (isAnimated !== animate.current)
      setTimeout(() => triggerAnimationStep(!isAnimated), 0); // Make it async to avoid a race condition in React state

    // `triggerAnimationStep` never changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animateProp]);

  const triggerAnimationStep = React.useCallback((delay = false) => {
    const previousIndex = transformIndex.current;
    transformIndex.current = !animate.current
      ? null
      : transformIndex.current === null
        ? 0
        : (transformIndex.current + 1) % transforms.current.length;

    if (previousIndex === transformIndex.current) return;

    setStyle({
      transitionDuration:
        previousIndex === null || transformIndex.current === null // From or to default state
          ? introDuration.current
          : duration.current,
      transitionDelay: delay ? delayStart.current : undefined,
      transform:
        transformIndex.current === null
          ? "none"
          : transforms.current[transformIndex.current],
    });
  }, []);

  return {
    className: cssStyles.animationProps,
    onTransitionEnd: () => triggerAnimationStep(),
    style,
  };
};
