import React from "react";
import { Accordion } from "../Accordion";

/**
 * Checks if the element is an Accordion component.
 * @param element - The React node to check
 * @returns true if the element is an Accordion
 */
export const isAccordion = (element: React.ReactNode): boolean => {
  if (
    React.isValidElement(element) &&
    (element.type === Accordion ||
      (typeof element.type === "function" &&
        // @ts-expect-error - displayName exists on function components
        element.type.displayName === "Accordion"))
  ) {
    return true;
  }
  return false;
};
