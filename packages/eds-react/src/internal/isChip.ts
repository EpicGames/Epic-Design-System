import React from "react";
import { Chip } from "../Chip";

/**
 * Checks if the element is a Chip component.
 * @param element - The React node to check
 * @returns true if the element is a Chip
 */
export const isChip = (element: React.ReactNode): boolean => {
  if (
    React.isValidElement(element) &&
    (element.type === Chip ||
      (typeof element.type === "function" &&
        // @ts-expect-error - displayName exists on function components
        element.type.displayName === "Chip"))
  ) {
    return true;
  }
  return false;
};
