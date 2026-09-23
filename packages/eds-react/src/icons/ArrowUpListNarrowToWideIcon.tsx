import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.53 7.47a.75.75 0 1 1-1.06 1.06L5.75 6.81V19a.75.75 0 0 1-1.5 0V6.81L2.53 8.53a.75.75 0 0 1-1.06-1.06L5 3.94zM22 18.25a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1 0-1.5zm-2-4.667a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5zm-2-4.666a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5zM16 4.25a.75.75 0 1 1 0 1.5h-3a.75.75 0 0 1 0-1.5z"
  />
);

export const ArrowUpListNarrowToWideIcon = createIcon(
  path,
  "ArrowUpListNarrowToWideIcon"
);

export default ArrowUpListNarrowToWideIcon;
