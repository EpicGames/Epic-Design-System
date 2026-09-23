import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 14.25a5.75 5.75 0 0 1 5.7 5H21a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1-.75-.75 4.25 4.25 0 0 0-8.5 0 .75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h3.3a5.75 5.75 0 0 1 5.7-5m3.03-8.28a.75.75 0 1 1-1.06 1.06l-1.22-1.22V12a.75.75 0 0 1-1.5 0V5.81l-1.22 1.22a.75.75 0 1 1-1.06-1.06L12 2.94z"
  />
);

export const BumpArrowUpIcon = createIcon(path, "BumpArrowUpIcon");

export default BumpArrowUpIcon;
