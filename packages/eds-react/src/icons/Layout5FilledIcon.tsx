import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h2.75zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25H9.75V3.25zm-6 10a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5z"
  />
);

export const Layout5FilledIcon = createIcon(path, "Layout5FilledIcon");

export default Layout5FilledIcon;
