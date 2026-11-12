import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    fillRule="evenodd"
    d="M18.73 3.262A2.25 2.25 0 0 1 20.75 5.5v13l-.012.23a2.25 2.25 0 0 1-2.008 2.008l-.23.012h-13a2.25 2.25 0 0 1-2.238-2.02l-.012-.23v-13A2.25 2.25 0 0 1 5.5 3.25h13zM15.78 19.25h2.72a.75.75 0 0 0 .75-.75v-3.1h-3.47zM5.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h8.78V4.75zm10.28 9.15h3.47v-3.8h-3.47zm0-5.3h3.47V5.5a.75.75 0 0 0-.75-.75h-2.72z"
    clipRule="evenodd"
  />
);

export const Layout12Icon = createIcon(path, "Layout12Icon");

export default Layout12Icon;
