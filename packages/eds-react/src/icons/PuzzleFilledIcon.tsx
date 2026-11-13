import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11 1.25a2.25 2.25 0 0 1 2.25 2.25v1.75h3.25a2.25 2.25 0 0 1 2.25 2.25v2.25h1.75a2.25 2.25 0 0 1 0 4.5h-1.75v4.25a2.25 2.25 0 0 1-2.25 2.25H14a.75.75 0 0 1-.75-.75v-1.5a2.25 2.25 0 0 0-4.5 0V20a.75.75 0 0 1-.75.75H5.5a2.25 2.25 0 0 1-2.25-2.25V15a.75.75 0 0 1 .75-.75h1.5a2.25 2.25 0 0 0 0-4.5H4A.75.75 0 0 1 3.25 9V7.5A2.25 2.25 0 0 1 5.5 5.25h3.25V3.5A2.25 2.25 0 0 1 11 1.25"
  />
);

export const PuzzleFilledIcon = createIcon(path, "PuzzleFilledIcon");

export default PuzzleFilledIcon;
