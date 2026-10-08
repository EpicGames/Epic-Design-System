import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    fillRule="evenodd"
    d="M18.73 3.262A2.25 2.25 0 0 1 20.75 5.5v13l-.012.23a2.25 2.25 0 0 1-2.008 2.008l-.23.012h-13a2.25 2.25 0 0 1-2.238-2.02l-.012-.23v-13A2.25 2.25 0 0 1 5.5 3.25h13zM4.75 15.78v2.72c0 .414.336.75.75.75h3.1v-3.47zm5.35 0v3.47h3.8v-3.47zm5.3 0v3.47h3.1a.75.75 0 0 0 .75-.75v-2.72zM5.5 4.75a.75.75 0 0 0-.75.75v8.78h14.5V5.5a.75.75 0 0 0-.75-.75z"
    clipRule="evenodd"
  />
);

export const Layout13Icon = createIcon(path, "Layout13Icon");

export default Layout13Icon;
