import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.97 11.97a.75.75 0 0 1 1.06 1.06l-2.22 2.22H13a.75.75 0 0 1 0 1.5H4.81l2.22 2.22a.75.75 0 1 1-1.06 1.06L1.94 16zm11-8a.75.75 0 0 1 1.06 0L22.06 8l-4.03 4.03a.75.75 0 0 1-1.06-1.06l2.22-2.22H11a.75.75 0 0 1 0-1.5h8.19l-2.22-2.22a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightArrowLeftHorizontalIcon = createIcon(
  path,
  "ArrowRightArrowLeftHorizontalIcon"
);

export default ArrowRightArrowLeftHorizontalIcon;
