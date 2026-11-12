import React from "react";

/**
 * Generates a descriptive error message for invalid children passed to container components.
 *
 * @param child - The invalid child element
 * @param expectedComponentName - Name of the expected component (e.g., "Chip", "MenuItem")
 * @param containerName - Name of the container component (e.g., "ChipGroup", "MenuSection")
 * @param additionalMessage - Optional additional guidance message
 * @returns A formatted error message
 *
 * @example
 * ```ts
 * const errorMsg = getInvalidChildErrorMessage(
 *   child,
 *   "MenuItem",
 *   "MenuSection",
 *   "Make sure to wrap MenuItem components in a MenuSection."
 * );
 * // Returns: "MenuSection only accepts MenuItem as children. Received: Button. Make sure to wrap MenuItem components in a MenuSection."
 * ```
 */
export const getInvalidChildErrorMessage = (
  child: React.ReactNode,
  expectedComponentName: string,
  containerName: string,
  additionalMessage?: string
): string => {
  let receivedType: string;

  if (!React.isValidElement(child)) {
    // Handle non-element children (strings, numbers, etc.)
    if (typeof child === "string") {
      receivedType = "string";
    } else if (typeof child === "number") {
      receivedType = "number";
    } else if (child === null) {
      receivedType = "null";
    } else if (child === undefined) {
      receivedType = "undefined";
    } else if (typeof child === "boolean") {
      receivedType = "boolean";
    } else {
      receivedType = typeof child;
    }
  } else {
    // Handle React elements with wrong type
    const childType = child.type as
      | string
      | (React.ComponentType & { displayName?: string });

    if (typeof childType === "string") {
      receivedType = childType;
    } else {
      receivedType =
        childType.displayName || childType.name || String(child.type);
    }
  }

  let message = `${containerName} only accepts ${expectedComponentName} as children. Received: ${receivedType}`;

  if (additionalMessage) {
    message += `. ${additionalMessage}`;
  }

  return message;
};
