import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.5 4.25A2.25 2.25 0 0 1 7.75 6.5v5a2.25 2.25 0 0 1-2.25 2.25H3.75V19a.75.75 0 0 1-1.5 0V5A.75.75 0 0 1 3 4.25zm8.5 0a.75.75 0 0 1 .75.75v14a.75.75 0 0 1-1.47.206l-2.53-8.853V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 1.47-.206l2.53 8.852V5a.75.75 0 0 1 .75-.75m5 0A2.75 2.75 0 0 1 21.75 7v2a.75.75 0 0 1-1.5 0V7a1.25 1.25 0 0 0-2.5 0v10a1.25 1.25 0 1 0 2.5 0v-3.25H20a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75v4a2.75 2.75 0 1 1-5.5 0V7A2.75 2.75 0 0 1 19 4.25m-15.25 8H5.5a.75.75 0 0 0 .75-.75v-5a.75.75 0 0 0-.75-.75H3.75z"
  />
);

export const PNGIcon = createIcon(path, "PNGIcon");

export default PNGIcon;
