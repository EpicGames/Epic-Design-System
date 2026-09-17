import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 1.25a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75M4.75 9.75v8.75c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V9.75zm.75-5a.75.75 0 0 0-.75.75v2.75h14.5V5.5a.75.75 0 0 0-.75-.75h-1.75v.75a.75.75 0 0 1-1.5 0v-.75h-6.5v.75a.75.75 0 0 1-1.5 0v-.75z"
  />
);

export const CalendarIcon = createIcon(path, "CalendarIcon");

export default CalendarIcon;
