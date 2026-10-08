import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.97 4.47a.75.75 0 1 1 1.06 1.06L8.56 12l6.47 6.47a.75.75 0 1 1-1.06 1.06L6.44 12z"
  />
);

export const ChevronLeftIcon = createIcon(path, "ChevronLeftIcon");

export default ChevronLeftIcon;
