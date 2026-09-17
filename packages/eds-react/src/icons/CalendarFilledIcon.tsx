import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 1.25a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75M4.75 18.5c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V9.25H4.75zm2.5-13.75V6a.75.75 0 0 0 1.5 0V4.75zm8 0V6a.75.75 0 0 0 1.5 0V4.75z"
  />
);

export const CalendarFilledIcon = createIcon(path, "CalendarFilledIcon");

export default CalendarFilledIcon;
