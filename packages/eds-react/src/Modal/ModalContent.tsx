"use client";

import React from "react";
import { cx } from "classix";
import { mergeRefs } from "../internal/mergeRefs";
import { useIsOverflown } from "../internal/useIsOverflown";
import { useModalContext } from "./ModalContext";
import { getScrollPosition } from "./utils/getScrollPosition";
import { useThrottledScrollPosition } from "./hooks/useThrottledScrollPosition";
import * as styles from "./ModalContent.css";

type ModalContentProps = React.ComponentPropsWithRef<"div">;

export const ModalContent = React.forwardRef<HTMLDivElement, ModalContentProps>(
  function ModalContent(props: ModalContentProps, ref) {
    const { children, className, ...rootProps } = props;

    const { isOverflown, setScrollPosition, setIsOverflown } =
      useModalContext();
    const contentRef = React.useRef<HTMLDivElement>(null);

    // Throttle scroll position updates for better performance
    const throttledSetScrollPosition =
      useThrottledScrollPosition(setScrollPosition);

    // Monitor if content is overflown
    const isOverflownHookValue = useIsOverflown(contentRef);

    React.useEffect(
      () => setIsOverflown(isOverflownHookValue),
      [isOverflownHookValue, setIsOverflown]
    );

    // Update scroll position
    React.useEffect(() => {
      if (isOverflown && contentRef.current) {
        throttledSetScrollPosition(getScrollPosition(contentRef.current));
      } else {
        setScrollPosition("none");
      }
    }, [isOverflown, setScrollPosition, throttledSetScrollPosition]);

    const scrollableProps: React.ComponentProps<"div"> = isOverflown
      ? {
          tabIndex: 0,
          onScroll: (e: React.UIEvent<HTMLDivElement>) =>
            throttledSetScrollPosition(getScrollPosition(e.currentTarget)),
        }
      : {};

    return (
      <div
        className={cx(styles.modalContent, className)}
        ref={mergeRefs(ref, contentRef)}
        {...rootProps}
        {...scrollableProps}
      >
        {children}
      </div>
    );
  }
);

ModalContent.displayName = "ModalContent";
