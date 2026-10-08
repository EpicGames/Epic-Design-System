import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15 18.25a.75.75 0 0 1 0 1.5h-.317a3.75 3.75 0 0 0 6.677-.084.75.75 0 0 1 1.344.668 5.25 5.25 0 0 1-8.958.741A.75.75 0 0 1 12.25 21v-2.75zm1-17a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v6.336a6.7 6.7 0 0 0-1.5-.47V9.25H4.75v9.25c0 .414.336.75.75.75h5.25v1.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75m2 11.5c1.75 0 3.3.857 4.253 2.174A.75.75 0 0 1 23.75 15v2.75H21a.75.75 0 0 1 0-1.5h.317a3.75 3.75 0 0 0-6.677.084.75.75 0 0 1-1.344-.668A5.25 5.25 0 0 1 18 12.75M7.25 6a.75.75 0 0 0 1.5 0V4.75h-1.5zm8 0a.75.75 0 0 0 1.5 0V4.75h-1.5z"
  />
);

export const CalendarArrowsFilledIcon = createIcon(
  path,
  "CalendarArrowsFilledIcon"
);

export default CalendarArrowsFilledIcon;
