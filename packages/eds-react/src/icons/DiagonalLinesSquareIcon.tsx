import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75zm10.47 2.22a.75.75 0 1 1 1.06 1.06l-9 9a.75.75 0 1 1-1.06-1.06zm0 4a.75.75 0 1 1 1.06 1.06l-5 5a.75.75 0 1 1-1.06-1.06zm0 4a.75.75 0 1 1 1.06 1.06l-1 1a.75.75 0 1 1-1.06-1.06zm-4-8a.75.75 0 1 1 1.06 1.06l-5 5a.75.75 0 1 1-1.06-1.06zm-4 0a.75.75 0 1 1 1.06 1.06l-1 1a.75.75 0 1 1-1.06-1.06z"
  />
);

export const DiagonalLinesSquareIcon = createIcon(
  path,
  "DiagonalLinesSquareIcon"
);

export default DiagonalLinesSquareIcon;
