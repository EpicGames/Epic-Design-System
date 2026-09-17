import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.25 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25v-2.25h8zm9.5-2.25a2.25 2.25 0 0 1-2.25 2.25h-5.75v-4.5h8zm-9.5-3.75h-8v-4h8zm9.5 0h-8v-4h8zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v3.75H3.25V5.5A2.25 2.25 0 0 1 5.5 3.25z"
  />
);

export const Layout1FilledIcon = createIcon(path, "Layout1FilledIcon");

export default Layout1FilledIcon;
