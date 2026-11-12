import type React from "react";
import { Segment } from "../SegmentedControl/Segment";
import { isComponentType } from "./isComponentType";

export const isSegment = (element: React.ReactNode) =>
  isComponentType(element, { types: Segment });
