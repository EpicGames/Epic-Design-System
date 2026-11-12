import React from "react";
import { Radio, type RadioProps } from "../Radio";

/**
 * Checks if the element is a Radio component.
 * @param element - The React node to check
 * @returns true if the element is a Radio
 */
export const isRadio = (element: React.ReactNode): boolean => {
  if (
    React.isValidElement<RadioProps>(element) &&
    (element.type === Radio ||
      (typeof element.type === "function" &&
        // @ts-expect-error - displayName exists on function components
        element.type.displayName === "Radio"))
  ) {
    return true;
  }
  return false;
};
