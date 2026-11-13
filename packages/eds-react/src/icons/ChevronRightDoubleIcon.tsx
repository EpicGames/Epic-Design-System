import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.47 4.47a.75.75 0 0 1 1.06 0L14.06 12l-7.53 7.53a.75.75 0 0 1-1.06-1.06L11.94 12 5.47 5.53a.75.75 0 0 1 0-1.06m7 0a.75.75 0 0 1 1.06 0L21.06 12l-7.53 7.53a.75.75 0 1 1-1.06-1.06L18.94 12l-6.47-6.47a.75.75 0 0 1 0-1.06"
  />
);

export const ChevronRightDoubleIcon = createIcon(
  path,
  "ChevronRightDoubleIcon"
);

export default ChevronRightDoubleIcon;
