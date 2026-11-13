import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-3a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm10 0a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-3a2.25 2.25 0 0 1-2.25-2.25v-13a2.25 2.25 0 0 1 2.25-2.25zm-13 1.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75zm10 0a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h3a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75z"
  />
);

export const SquareSplitVerticallyIcon = createIcon(
  path,
  "SquareSplitVerticallyIcon"
);

export default SquareSplitVerticallyIcon;
