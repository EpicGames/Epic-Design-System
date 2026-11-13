import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-8.75 16h8.75a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75H9.75zM5.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h2.75V4.75zm11.5 8.5a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5zm0-3a.75.75 0 0 1 0 1.5h-5a.75.75 0 0 1 0-1.5z"
  />
);

export const Layout5Icon = createIcon(path, "Layout5Icon");

export default Layout5Icon;
