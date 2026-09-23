import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12a9.72 9.72 0 0 1 2.855-6.895.75.75 0 0 1 1.061 1.061A8.22 8.22 0 0 0 3.75 12a8.25 8.25 0 1 0 9-8.215V6a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75M7.47 7.47a.75.75 0 0 1 1.06 0l4 4a.75.75 0 1 1-1.06 1.06l-4-4a.75.75 0 0 1 0-1.06"
  />
);

export const TimerIcon = createIcon(path, "TimerIcon");

export default TimerIcon;
