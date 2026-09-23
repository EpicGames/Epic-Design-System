import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM7.53 8.47a.75.75 0 1 0-1.06 1.06L8.94 12l-2.47 2.47a.75.75 0 1 0 1.06 1.06L11.06 12zM12 14.25a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5z"
  />
);

export const TerminalFilledIcon = createIcon(path, "TerminalFilledIcon");

export default TerminalFilledIcon;
