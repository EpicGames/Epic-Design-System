import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.5 8.25a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1-2.25 2.25h-2.75v1.5H12a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5h1.25v-1.5H2.5A2.25 2.25 0 0 1 .25 16.5v-6A2.25 2.25 0 0 1 2.5 8.25zm-11 1.5a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75v-6a.75.75 0 0 0-.75-.75zm19-7.5a2.25 2.25 0 0 1 2.25 2.25v6a2.25 2.25 0 0 1-2.25 2.25h-2.75v1.5H20a.75.75 0 0 1 0 1.5h-2.75v-4.5h4.25a.75.75 0 0 0 .75-.75v-6a.75.75 0 0 0-.75-.75h-11a.75.75 0 0 0-.75.75v2.25h-1.5V4.5a2.25 2.25 0 0 1 2.25-2.25z"
  />
);

export const DualDisplayFilledIcon = createIcon(path, "DualDisplayFilledIcon");

export default DualDisplayFilledIcon;
