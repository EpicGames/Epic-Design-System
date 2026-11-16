import type React from "react";
import { IconButton } from "../IconButton";
import { Button } from "../Button";
import { isComponentType } from "./isComponentType";

// Checks if the element is either a Button or IconButton
export const isButton = (element: React.ReactNode) =>
  isComponentType(element, {
    types: [Button, IconButton],
    displayNames: ["Button", "IconButton"],
  });
