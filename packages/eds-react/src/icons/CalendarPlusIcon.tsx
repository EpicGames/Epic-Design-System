import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m0 2.5a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75m-2-13.5a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v5.79a7.2 7.2 0 0 0-1.5-.43V9.75H4.75v8.75c0 .414.336.75.75.75h5.36a7.2 7.2 0 0 0 .431 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75M5.5 4.75a.75.75 0 0 0-.75.75v2.75h14.5V5.5a.75.75 0 0 0-.75-.75h-1.75v.75a.75.75 0 0 1-1.5 0v-.75h-6.5v.75a.75.75 0 0 1-1.5 0v-.75z"
  />
);

export const CalendarPlusIcon = createIcon(path, "CalendarPlusIcon");

export default CalendarPlusIcon;
