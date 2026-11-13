import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7 4.25a.75.75 0 0 1 .75.75v12a2.75 2.75 0 1 1-5.5 0v-2a.75.75 0 0 1 1.5 0v2a1.25 1.25 0 1 0 2.5 0V5A.75.75 0 0 1 7 4.25m5 0A2.75 2.75 0 0 1 14.75 7v4A2.75 2.75 0 0 1 12 13.75h-1.25V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .75-.75zm7 0A2.75 2.75 0 0 1 21.75 7v2a.75.75 0 0 1-1.5 0V7a1.25 1.25 0 1 0-2.5 0v10a1.25 1.25 0 1 0 2.5 0v-3.25H20a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75v4a2.75 2.75 0 1 1-5.5 0V7A2.75 2.75 0 0 1 19 4.25m-8.25 8H12c.69 0 1.25-.56 1.25-1.25V7c0-.69-.56-1.25-1.25-1.25h-1.25z"
  />
);

export const JPGIcon = createIcon(path, "JPGIcon");

export default JPGIcon;
