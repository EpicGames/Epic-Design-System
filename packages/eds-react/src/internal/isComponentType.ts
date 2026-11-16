import React from "react";

type ComponentTypeMatcher = {
  /**
   * Component type(s) to check against.
   * Can be a single component or an array of components.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  types?: React.ComponentType<any> | React.ComponentType<any>[];
  /**
   * Display name(s) to check.
   * Can be a single string or an array of strings.
   */
  displayNames?: string | string[];
  /**
   * Optional function to match against displayName.
   * If provided, will be used instead of exact displayName matching.
   */
  displayNameMatcher?: (displayName: string) => boolean;
};

/**
 * Generic helper to check if a React element matches specific component type(s).
 *
 * Supports three matching strategies:
 * 1. Direct type comparison (element.type === Component)
 * 2. Display name exact match (element.type.displayName === "ComponentName")
 * 3. Display name pattern match (custom matcher function)
 *
 * @param element - The React node to check
 * @param matcher - Configuration object with matching criteria
 * @returns true if the element matches any of the provided criteria
 *
 * @example
 * // Simple type check
 * isComponentType(element, { types: Counter })
 *
 * @example
 * // Type check with displayName fallback
 * isComponentType(element, {
 *   types: MenuItem,
 *   displayNames: "MenuItem"
 * })
 *
 * @example
 * // Multiple types
 * isComponentType(element, {
 *   types: [Button, IconButton],
 *   displayNames: ["Button", "IconButton"]
 * })
 *
 * @example
 * // Pattern matching
 * isComponentType(element, {
 *   types: Icon,
 *   displayNameMatcher: (name) => name.endsWith("Icon")
 * })
 */
export const isComponentType = (
  element: React.ReactNode,
  matcher: ComponentTypeMatcher
): boolean => {
  if (!React.isValidElement(element)) {
    return false;
  }

  const { types, displayNames, displayNameMatcher } = matcher;

  // Normalize to arrays for uniform processing
  const typesArray = types ? (Array.isArray(types) ? types : [types]) : [];
  const namesArray = displayNames
    ? Array.isArray(displayNames)
      ? displayNames
      : [displayNames]
    : [];

  // Check direct type match
  if (typesArray.length > 0 && typesArray.some(type => element.type === type)) {
    return true;
  }

  // Check displayName (for function components and forwardRef components)
  // Note: forwardRef components are objects, not functions
  if (typeof element.type === "function" || typeof element.type === "object") {
    const displayName = (
      element.type as React.ComponentType & { displayName?: string }
    ).displayName;

    if (displayName && typeof displayName === "string") {
      // Check custom matcher
      if (displayNameMatcher && displayNameMatcher(displayName)) {
        return true;
      }

      // Check exact name matches
      if (namesArray.length > 0 && namesArray.includes(displayName)) {
        return true;
      }
    }
  }

  return false;
};
