import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 18.25a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 1 .75-.75M11.75 18a.75.75 0 0 1-1.5 0v-3.19l-5.72 5.72a.75.75 0 1 1-1.06-1.06l5.72-5.72H6a.75.75 0 0 1 0-1.5h5.75zM21 15.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zM19.47 3.47a.75.75 0 1 1 1.06 1.06l-5.72 5.72H18a.75.75 0 0 1 0 1.5h-5.75V6a.75.75 0 0 1 1.5 0v3.19zM5 7.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zm3-5a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 8 2.25"
  />
);

export const ArrowUpLeftArrowDownRightCollideIcon = createIcon(
  path,
  "ArrowUpLeftArrowDownRightCollideIcon"
);

export default ArrowUpLeftArrowDownRightCollideIcon;
