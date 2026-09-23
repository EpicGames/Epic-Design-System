import type React from "react";
import { Icon } from "../Icon";
import { isComponentType } from "./isComponentType";

// Checks if the element is either a Icon or a icon component created with createIcon()
export const isIcon = (element: React.ReactNode) =>
  isComponentType(element, {
    types: Icon,
    displayNameMatcher: name => name.endsWith("Icon"),
  });
