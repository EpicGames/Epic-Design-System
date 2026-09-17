import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 6.25a2.25 2.25 0 0 1 2.25 2.25v10a2.25 2.25 0 0 1-2.25 2.25h-10a2.25 2.25 0 0 1-2.25-2.25V16a.75.75 0 0 1 1.5 0v2.5c0 .414.336.75.75.75h10a.75.75 0 0 0 .75-.75v-10a.75.75 0 0 0-.75-.75H15a.75.75 0 0 1 0-1.5zM2.47 3.47a.75.75 0 0 1 1.06 0l6.72 6.72V7a.75.75 0 0 1 1.5 0v5.75H6a.75.75 0 0 1 0-1.5h3.19L2.47 4.53a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowDownRightToSquareIcon = createIcon(
  path,
  "ArrowDownRightToSquareIcon"
);

export default ArrowDownRightToSquareIcon;
