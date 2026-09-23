import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.47 4.47a.75.75 0 0 1 1.06 0L14.06 12l-7.53 7.53a.75.75 0 0 1-1.06-1.06L11.94 12 5.47 5.53a.75.75 0 0 1 0-1.06M17 4.25a.75.75 0 0 1 .75.75v14a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .75-.75"
  />
);

export const ChevronRightToLineIcon = createIcon(
  path,
  "ChevronRightToLineIcon"
);

export default ChevronRightToLineIcon;
