import type React from "react";
import { MenuItem } from "../Menu/MenuItem";
import { isComponentType } from "./isComponentType";

/**
 * Checks if the element is a MenuItem component.
 * @param element - The React node to check
 * @returns true if the element is a MenuItem
 */
export const isMenuItem = (element: React.ReactNode): boolean =>
  isComponentType(element, {
    types: MenuItem,
    displayNames: "MenuItem",
  });
