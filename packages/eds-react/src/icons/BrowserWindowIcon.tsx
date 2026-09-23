import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-6.75H3.75zM4.5 5.75a.75.75 0 0 0-.75.75v2.75h16.5V6.5a.75.75 0 0 0-.75-.75zm1 1a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5m2 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5m2 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5"
  />
);

export const BrowserWindowIcon = createIcon(path, "BrowserWindowIcon");

export default BrowserWindowIcon;
