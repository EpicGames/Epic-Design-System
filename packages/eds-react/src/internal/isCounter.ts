import type React from "react";
import { Counter } from "../Counter";
import { isComponentType } from "./isComponentType";

export const isCounter = (element: React.ReactNode) =>
  isComponentType(element, { types: Counter });
