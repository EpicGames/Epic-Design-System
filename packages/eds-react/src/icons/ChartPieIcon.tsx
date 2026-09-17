import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.25 4.85a7.752 7.752 0 0 0 1.25 15.4 7.75 7.75 0 0 0 7.648-6.5h1.516A9.25 9.25 0 1 1 10.25 3.336zm2.25-2.6a9.25 9.25 0 0 1 9.25 9.25.75.75 0 0 1-.75.75h-9.25V3a.75.75 0 0 1 .75-.75m.75 8.5h6.963a7.75 7.75 0 0 0-6.963-6.964z"
  />
);

export const ChartPieIcon = createIcon(path, "ChartPieIcon");

export default ChartPieIcon;
