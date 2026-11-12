import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM4.75 18.5c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V9.75H4.75zM16 15.25a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5zM5.5 4.75a.75.75 0 0 0-.75.75v2.75h14.5V5.5a.75.75 0 0 0-.75-.75z"
  />
);

export const Layout6Icon = createIcon(path, "Layout6Icon");

export default Layout6Icon;
