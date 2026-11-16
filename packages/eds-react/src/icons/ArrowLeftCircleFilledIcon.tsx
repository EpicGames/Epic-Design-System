import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m.03 5.72a.75.75 0 0 0-1.06 0L6.94 12l4.03 4.03a.75.75 0 1 0 1.06-1.06l-2.22-2.22H16a.75.75 0 0 0 0-1.5H9.81l2.22-2.22a.75.75 0 0 0 0-1.06"
  />
);

export const ArrowLeftCircleFilledIcon = createIcon(
  path,
  "ArrowLeftCircleFilledIcon"
);

export default ArrowLeftCircleFilledIcon;
