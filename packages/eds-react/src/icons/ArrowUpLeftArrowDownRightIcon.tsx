import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.25 18.19V15a.75.75 0 0 1 1.5 0v5.75H15a.75.75 0 0 1 0-1.5h3.19l-5.22-5.22 1.06-1.06zM9 3.25a.75.75 0 0 1 0 1.5H5.81l5.22 5.22-1.06 1.06-5.22-5.22V9a.75.75 0 0 1-1.5 0V3.25z"
  />
);

export const ArrowUpLeftArrowDownRightIcon = createIcon(
  path,
  "ArrowUpLeftArrowDownRightIcon"
);

export default ArrowUpLeftArrowDownRightIcon;
