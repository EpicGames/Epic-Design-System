import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    fillRule="evenodd"
    d="M18.73 3.262A2.25 2.25 0 0 1 20.75 5.5v13l-.012.23a2.25 2.25 0 0 1-2.008 2.008l-.23.012h-13a2.25 2.25 0 0 1-2.238-2.02l-.012-.23v-13A2.25 2.25 0 0 1 5.5 3.25h13zM12.726 19.25H18.5a.75.75 0 0 0 .75-.75v-5.75h-6.525zM4.75 18.5c0 .414.336.75.75.75h5.725v-6.5H4.75zm7.975-7.25h6.525V5.5a.75.75 0 0 0-.75-.75h-5.775zM5.5 4.75a.75.75 0 0 0-.75.75v5.75h6.475v-6.5z"
    clipRule="evenodd"
  />
);

export const Layout10Icon = createIcon(path, "Layout10Icon");

export default Layout10Icon;
