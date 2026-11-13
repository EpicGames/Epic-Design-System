import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 4a.75.75 0 0 0-.75.75v5.31l3.72 3.72a.75.75 0 0 0 1.06-1.06l-3.28-3.28V7a.75.75 0 0 0-.75-.75"
  />
);

export const ClockFilledIcon = createIcon(path, "ClockFilledIcon");

export default ClockFilledIcon;
