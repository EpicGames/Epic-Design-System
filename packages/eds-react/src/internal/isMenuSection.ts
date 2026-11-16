import type React from "react";
import { MenuSection } from "../Menu/MenuSection";
import { isComponentType } from "./isComponentType";

/**
 * Checks if the element is a MenuSection component.
 * @param element - The React node to check
 * @returns true if the element is a MenuSection
 */
export const isMenuSection = (element: React.ReactNode): boolean =>
  isComponentType(element, {
    types: MenuSection,
    displayNames: "MenuSection",
  });
