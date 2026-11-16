import React from "react";
import { Toggle } from "../Toggle";

/**
 * Checks if the element is a Toggle component.
 * @param element - The React node to check
 * @returns true if the element is a Toggle
 */
export const isToggle = (element: React.ReactNode): boolean => {
  if (
    React.isValidElement(element) &&
    (element.type === Toggle ||
      (typeof element.type === "function" &&
        // @ts-expect-error - displayName exists on function components
        element.type.displayName === "Toggle"))
  ) {
    return true;
  }
  return false;
};
