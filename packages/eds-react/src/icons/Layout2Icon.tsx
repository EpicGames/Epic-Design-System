import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-8.75 16h8.75a.75.75 0 0 0 .75-.75V9.75h-9.5zm-5-.75c0 .414.336.75.75.75h2.75v-9.5h-3.5zm5-10.25h9.5V5.5a.75.75 0 0 0-.75-.75H9.75zM5.5 4.75a.75.75 0 0 0-.75.75v2.75h3.5v-3.5z"
  />
);

export const Layout2Icon = createIcon(path, "Layout2Icon");

export default Layout2Icon;
