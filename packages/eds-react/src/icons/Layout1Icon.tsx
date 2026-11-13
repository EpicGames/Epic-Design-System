import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-5.75 16h5.75a.75.75 0 0 0 .75-.75v-2.75h-6.5zm-8-.75c0 .414.336.75.75.75h5.75v-3.5h-6.5zm8-4.25h6.5v-3.5h-6.5zm-8 0h6.5v-3.5h-6.5zm.75-9.5a.75.75 0 0 0-.75.75v3.75h14.5V5.5a.75.75 0 0 0-.75-.75z"
  />
);

export const Layout1Icon = createIcon(path, "Layout1Icon");

export default Layout1Icon;
