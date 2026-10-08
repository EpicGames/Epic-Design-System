import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3 4.25a.75.75 0 0 1 .75.75v12.5c0 .414.336.75.75.75H21a.75.75 0 0 1 0 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25V5A.75.75 0 0 1 3 4.25M20.75 11a.75.75 0 0 1-1.5 0V7.81l-5.72 5.72a.75.75 0 0 1-1.06 0L11 12.06l-3.47 3.47a.75.75 0 1 1-1.06-1.06l4-4 .056-.052a.75.75 0 0 1 1.004.052L13 11.94l5.19-5.19H15a.75.75 0 0 1 0-1.5h5.75z"
  />
);

export const ChartLineUpTrendXYAxisIcon = createIcon(
  path,
  "ChartLineUpTrendXYAxisIcon"
);

export default ChartLineUpTrendXYAxisIcon;
