import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m21.06 18-4.53 4.53a.75.75 0 0 1-.382.205l-2.5.5a.75.75 0 0 1-.883-.883l.5-2.5a.75.75 0 0 1 .205-.382L18 14.94zM16 1.25a.75.75 0 0 1 .75.75v1.25h1.75a2.25 2.25 0 0 1 2.25 2.25v5.826a2.25 2.25 0 0 0-1.5.364V9.25H4.75v9.25c0 .414.336.75.75.75h6.528l-.005.018-.038.16-.265 1.322H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h1.75V2a.75.75 0 0 1 1.5 0v1.25h6.5V2a.75.75 0 0 1 .75-.75m3.97 11.72a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06L22 17.06 18.94 14zM7.25 6a.75.75 0 0 0 1.5 0V4.75h-1.5zm8 0a.75.75 0 0 0 1.5 0V4.75h-1.5z"
  />
);

export const CalendarPenFilledIcon = createIcon(path, "CalendarPenFilledIcon");

export default CalendarPenFilledIcon;
