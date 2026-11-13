import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    fillRule="evenodd"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM4.75 18.5c0 .414.336.75.75.75h5.75v-6.5h-6.5zm8 .75h5.75a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75h-5.75zM5.5 4.75a.75.75 0 0 0-.75.75v5.75h6.5v-6.5z"
    clipRule="evenodd"
  />
);

export const Layout7Icon = createIcon(path, "Layout7Icon");

export default Layout7Icon;
