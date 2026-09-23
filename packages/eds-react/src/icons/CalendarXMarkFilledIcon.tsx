import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-2-11a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v5.79a7.2 7.2 0 0 0-1.5-.43V9.25H4.75v9.25c0 .414.336.75.75.75h5.36a7.2 7.2 0 0 0 .431 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75m4.53 14.22a.75.75 0 0 0-1.06 0L18 16.94l-1.47-1.47a.75.75 0 0 0-1.06 1.06L16.94 18l-1.47 1.47a.75.75 0 0 0 1.06 1.06L18 19.06l1.47 1.47a.75.75 0 0 0 1.06-1.06L19.06 18l1.47-1.47a.75.75 0 0 0 0-1.06M7.25 6a.75.75 0 0 0 1.5 0V4.75h-1.5zm8 0a.75.75 0 0 0 1.5 0V4.75h-1.5z"
  />
);

export const CalendarXMarkFilledIcon = createIcon(
  path,
  "CalendarXMarkFilledIcon"
);

export default CalendarXMarkFilledIcon;
