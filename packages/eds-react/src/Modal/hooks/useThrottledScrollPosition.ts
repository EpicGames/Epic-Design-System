import React from "react";
import type { ScrollPosition } from "../Modal";

/**
 * Custom hook to throttle scroll position updates
 * @param callback - Function to call with the scroll position
 * @param delay - Delay in milliseconds (default: 100ms)
 * @returns Throttled callback function
 */
export function useThrottledScrollPosition(
  callback: (position: ScrollPosition) => void,
  delay = 50
): (position: ScrollPosition) => void {
  const timeoutRef = React.useRef<NodeJS.Timeout | null>(null);
  const lastCallRef = React.useRef<number>(0);

  return React.useCallback(
    (position: ScrollPosition) => {
      const now = Date.now();
      const timeSinceLastCall = now - lastCallRef.current;

      if (timeSinceLastCall >= delay) {
        // Enough time has passed, execute immediately
        lastCallRef.current = now;
        callback(position);
      } else {
        // Schedule for later
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
          lastCallRef.current = Date.now();
          callback(position);
        }, delay - timeSinceLastCall);
      }
    },
    [callback, delay]
  );
}
