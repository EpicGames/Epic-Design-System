import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25V9.75h5zm12.5-2.25a2.25 2.25 0 0 1-2.25 2.25H9.75v-11h11zM8.25 8.25h-5V5.5A2.25 2.25 0 0 1 5.5 3.25h2.75zm10.25-5a2.25 2.25 0 0 1 2.25 2.25v2.75h-11v-5z"
  />
);

export const Layout2FilledIcon = createIcon(path, "Layout2FilledIcon");

export default Layout2FilledIcon;
