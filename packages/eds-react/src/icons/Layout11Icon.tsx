import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    fillRule="evenodd"
    d="M18.73 3.262A2.25 2.25 0 0 1 20.75 5.5v13l-.012.23a2.25 2.25 0 0 1-2.008 2.008l-.23.012h-13a2.25 2.25 0 0 1-2.238-2.02l-.012-.23v-13A2.25 2.25 0 0 1 5.5 3.25h13zM9.725 19.25H18.5a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75H9.725zM4.75 15.4v3.1c0 .414.336.75.75.75h2.725V15.4zm0-5.3v3.8h3.475v-3.8zm.75-5.35a.75.75 0 0 0-.75.75v3.1h3.475V4.75z"
    clipRule="evenodd"
  />
);

export const Layout11Icon = createIcon(path, "Layout11Icon");

export default Layout11Icon;
