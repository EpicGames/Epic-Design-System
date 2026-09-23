import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 16.25a.75.75 0 0 1 .75.75v2.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25V17a.75.75 0 0 1 1.5 0v2.5c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V17a.75.75 0 0 1 .75-.75m-3.47-9.78a.75.75 0 1 1-1.06 1.06l-2.72-2.72V17a.75.75 0 0 1-1.5 0V4.81L8.53 7.53a.75.75 0 1 1-1.06-1.06L12 1.94z"
  />
);

export const ArrowUpFromBracketIcon = createIcon(
  path,
  "ArrowUpFromBracketIcon"
);

export default ArrowUpFromBracketIcon;
