import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3 4.25a.75.75 0 0 1 .75.75v12.5c0 .414.336.75.75.75H21a.75.75 0 0 1 0 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25V5A.75.75 0 0 1 3 4.25m3.47 1.22a.75.75 0 0 1 1.06 0L12 9.94l1.47-1.47a.75.75 0 0 1 1.06 0l4.72 4.72V10a.75.75 0 0 1 1.5 0v5.75H15a.75.75 0 0 1 0-1.5h3.19L14 10.06l-1.47 1.47a.75.75 0 0 1-1.004.052l-.056-.052-5-5a.75.75 0 0 1 0-1.06"
  />
);

export const ChartLineDownTrendXYAxisIcon = createIcon(
  path,
  "ChartLineDownTrendXYAxisIcon"
);

export default ChartLineDownTrendXYAxisIcon;
