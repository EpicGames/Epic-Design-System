import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7.47 16.47a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-1.5-1.5a.75.75 0 1 1 1.06-1.06l.97.97zM21 18.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5zM7.47 9.47a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-1.5-1.5a.75.75 0 1 1 1.06-1.06l.97.97zM21 11.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5zM7.47 2.47a.75.75 0 1 1 1.06 1.06l-3 3a.75.75 0 0 1-1.06 0l-1.5-1.5a.75.75 0 1 1 1.06-1.06l.97.97zM21 4.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5z"
  />
);

export const ChecklistIcon = createIcon(path, "ChecklistIcon");

export default ChecklistIcon;
