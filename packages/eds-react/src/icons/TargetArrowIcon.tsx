import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25a.75.75 0 0 1 0 1.5A8.25 8.25 0 1 0 20.25 12a.75.75 0 0 1 1.5 0c0 5.385-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-1.15 4.114a.751.751 0 0 1 .3 1.471 4.25 4.25 0 1 0 5.016 5.016.75.75 0 0 1 1.469.297 5.75 5.75 0 1 1-6.784-6.784M19 5l3 1-3 3-2.205-.735-4.265 4.265a.75.75 0 1 1-1.06-1.06l4.264-4.266L15 5l3-3z"
  />
);

export const TargetArrowIcon = createIcon(path, "TargetArrowIcon");

export default TargetArrowIcon;
