import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 2.25a3.75 3.75 0 0 1 .75 7.425V12A3.75 3.75 0 0 1 15 15.75h-2.25V21a.75.75 0 0 1-1.5 0v-5.25H9A3.75 3.75 0 0 1 5.25 12V9.675a3.751 3.751 0 1 1 1.5 0V12A2.25 2.25 0 0 0 9 14.25h6A2.25 2.25 0 0 0 17.25 12V9.675A3.751 3.751 0 0 1 18 2.25M6 3.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m12 0a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
  />
);

export const ForkIcon = createIcon(path, "ForkIcon");

export default ForkIcon;
