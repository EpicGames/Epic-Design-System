import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7 4.25a.75.75 0 0 1 .75.75v14a.75.75 0 0 1-1.5 0V5A.75.75 0 0 1 7 4.25m10.47.22a.75.75 0 1 1 1.06 1.06L12.06 12l6.47 6.47a.75.75 0 1 1-1.06 1.06L9.94 12z"
  />
);

export const ChevronLeftToLineIcon = createIcon(path, "ChevronLeftToLineIcon");

export default ChevronLeftToLineIcon;
