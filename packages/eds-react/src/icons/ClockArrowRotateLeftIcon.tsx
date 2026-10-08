import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75a9.72 9.72 0 0 1-6.895-2.855.75.75 0 0 1 1.061-1.061A8.22 8.22 0 0 0 12 20.25 8.25 8.25 0 1 0 6.72 5.66l1.81 1.81A.75.75 0 0 1 8 8.75H2.75V3.5a.75.75 0 0 1 1.28-.53l1.626 1.626A9.7 9.7 0 0 1 12 2.25m0 4a.75.75 0 0 1 .75.75v4.69l3.28 3.28a.75.75 0 0 1-1.06 1.06l-3.72-3.72V7a.75.75 0 0 1 .75-.75"
  />
);

export const ClockArrowRotateLeftIcon = createIcon(
  path,
  "ClockArrowRotateLeftIcon"
);

export default ClockArrowRotateLeftIcon;
