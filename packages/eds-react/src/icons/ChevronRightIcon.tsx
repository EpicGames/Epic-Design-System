import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.97 4.47a.75.75 0 0 1 1.06 0L17.56 12l-7.53 7.53a.75.75 0 0 1-1.06-1.06L15.44 12 8.97 5.53a.75.75 0 0 1 0-1.06"
  />
);

export const ChevronRightIcon = createIcon(path, "ChevronRightIcon");

export default ChevronRightIcon;
