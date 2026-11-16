import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 13.25a2.25 2.25 0 0 1 2.25 2.25v3a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-3a2.25 2.25 0 0 1 2.25-2.25zm-13 1.5a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-3a.75.75 0 0 0-.75-.75zm13-11.5a2.25 2.25 0 0 1 2.25 2.25v3a2.25 2.25 0 0 1-2.25 2.25h-13A2.25 2.25 0 0 1 3.25 8.5v-3A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75v3c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-3a.75.75 0 0 0-.75-.75z"
  />
);

export const SquareSplitHorizontallyIcon = createIcon(
  path,
  "SquareSplitHorizontallyIcon"
);

export default SquareSplitHorizontallyIcon;
