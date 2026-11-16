import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-5.75 16h5.75a.75.75 0 0 0 .75-.75v-5.75h-6.5zM5.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h5.75V4.75zm7.25 6.5h6.5V5.5a.75.75 0 0 0-.75-.75h-5.75z"
  />
);

export const Layout3Icon = createIcon(path, "Layout3Icon");

export default Layout3Icon;
