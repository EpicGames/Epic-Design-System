import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm-15 1.5a.75.75 0 0 0-.75.75v11c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75zm1.97 2.72a.75.75 0 0 1 1.06 0L11.06 12l-3.53 3.53a.75.75 0 1 1-1.06-1.06L8.94 12 6.47 9.53a.75.75 0 0 1 0-1.06M17 14.25a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5z"
  />
);

export const TerminalIcon = createIcon(path, "TerminalIcon");

export default TerminalIcon;
