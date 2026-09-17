import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 16.75a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-11A2.25 2.25 0 0 0 6.25 5.5v9a2.25 2.25 0 0 0 2.25 2.25zM7.75 5.5a.75.75 0 0 1 .75-.75h11a.75.75 0 0 1 .75.75v1.75H7.75zm7.75 15.25a2.25 2.25 0 0 0 2.25-2.25v-.25h-1.5v.25a.75.75 0 0 1-.75.75h-11a.75.75 0 0 1-.75-.75v-9a.75.75 0 0 1 .75-.75h.25v-1.5H4.5A2.25 2.25 0 0 0 2.25 9.5v9a2.25 2.25 0 0 0 2.25 2.25zm-7-5.5a.75.75 0 0 1-.75-.75V8.75h12.5v5.75a.75.75 0 0 1-.75.75z"
  />
);

export const PopupWindowOnRectangleIcon = createIcon(
  path,
  "PopupWindowOnRectangleIcon"
);

export default PopupWindowOnRectangleIcon;
