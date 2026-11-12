import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25a.75.75 0 0 1 .644.364l1.5 2.5A.75.75 0 0 1 13.5 6.25h-.75v7.316l6.336 3.66.376-.65a.75.75 0 0 1 1.306.01l1.415 2.55a.75.75 0 0 1-.644 1.114l-2.915.049a.75.75 0 0 1-.662-1.125l.374-.65L12 14.865l-6.34 3.66.375.649a.75.75 0 0 1-.662 1.125l-2.915-.049a.75.75 0 0 1-.643-1.114l1.415-2.55a.75.75 0 0 1 1.305-.01l.375.65 6.34-3.66V6.25h-.75a.75.75 0 0 1-.643-1.136l1.5-2.5A.75.75 0 0 1 12 2.25"
  />
);

export const GizmoIcon = createIcon(path, "GizmoIcon");

export default GizmoIcon;
