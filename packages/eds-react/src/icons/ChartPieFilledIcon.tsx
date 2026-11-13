import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.75 13.25h9.967c-.382 4.758-4.361 8.5-9.217 8.5a9.25 9.25 0 0 1-.75-18.468zm2.293-10.985a9.25 9.25 0 0 1 8.691 8.692.75.75 0 0 1-.749.793H12.25V3.014a.75.75 0 0 1 .793-.749"
  />
);

export const ChartPieFilledIcon = createIcon(path, "ChartPieFilledIcon");

export default ChartPieFilledIcon;
