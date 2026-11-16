import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5 4.25a.75.75 0 0 1 .75.75v12.19l1.72-1.72a.75.75 0 0 1 1.06 1.06L5 20.06l-3.53-3.53a.75.75 0 1 1 1.06-1.06l1.72 1.72V5A.75.75 0 0 1 5 4.25m11 14a.75.75 0 0 1 0 1.5h-3a.75.75 0 0 1 0-1.5zm2-4.667a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5zm2-4.666a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5zm2-4.667a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1 0-1.5z"
  />
);

export const ArrowDownListWideToNarrowIcon = createIcon(
  path,
  "ArrowDownListWideToNarrowIcon"
);

export default ArrowDownListWideToNarrowIcon;
