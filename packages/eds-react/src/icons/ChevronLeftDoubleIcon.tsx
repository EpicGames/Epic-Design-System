import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.47 4.47a.75.75 0 1 1 1.06 1.06L5.06 12l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.94 12zm7 0a.75.75 0 1 1 1.06 1.06L12.06 12l6.47 6.47a.75.75 0 1 1-1.06 1.06L9.94 12z"
  />
);

export const ChevronLeftDoubleIcon = createIcon(path, "ChevronLeftDoubleIcon");

export default ChevronLeftDoubleIcon;
