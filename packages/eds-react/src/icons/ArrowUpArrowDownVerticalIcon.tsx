import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 10.25a.75.75 0 0 1 .75.75v8.19l2.22-2.22a.75.75 0 1 1 1.06 1.06L16 22.06l-4.03-4.03a.75.75 0 1 1 1.06-1.06l2.22 2.22V11a.75.75 0 0 1 .75-.75m-3.97-4.28a.75.75 0 1 1-1.06 1.06L8.75 4.81V13a.75.75 0 0 1-1.5 0V4.81L5.03 7.03a.75.75 0 1 1-1.06-1.06L8 1.94z"
  />
);

export const ArrowUpArrowDownVerticalIcon = createIcon(
  path,
  "ArrowUpArrowDownVerticalIcon"
);

export default ArrowUpArrowDownVerticalIcon;
