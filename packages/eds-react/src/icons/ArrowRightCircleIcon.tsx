import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m-.03 4.22a.75.75 0 0 1 1.06 0L17.06 12l-4.03 4.03a.75.75 0 1 1-1.06-1.06l2.22-2.22H8a.75.75 0 0 1 0-1.5h6.19l-2.22-2.22a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightCircleIcon = createIcon(path, "ArrowRightCircleIcon");

export default ArrowRightCircleIcon;
