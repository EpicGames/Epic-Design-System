import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a.75.75 0 0 1 0 1.5h-3.19l5.72 5.72a.75.75 0 1 1-1.06 1.06l-5.72-5.72V18a.75.75 0 0 1-1.5 0v-5.75zM3.47 3.47a.75.75 0 0 1 1.06 0l5.72 5.72V6a.75.75 0 1 1 1.5 0v5.75H6a.75.75 0 0 1 0-1.5h3.19L3.47 4.53a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowDownRightArrowUpLeftIcon = createIcon(
  path,
  "ArrowDownRightArrowUpLeftIcon"
);

export default ArrowDownRightArrowUpLeftIcon;
