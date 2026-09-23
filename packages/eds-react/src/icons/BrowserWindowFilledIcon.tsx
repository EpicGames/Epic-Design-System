import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.238-2.02l-.012-.23v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 17.5l.004.077a.75.75 0 0 0 .746.673h15a.75.75 0 0 0 .75-.75V9.75H3.75zM5.005 6.13a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75m2.495 0a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75m2.505 0a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75"
  />
);

export const BrowserWindowFilledIcon = createIcon(
  path,
  "BrowserWindowFilledIcon"
);

export default BrowserWindowFilledIcon;
