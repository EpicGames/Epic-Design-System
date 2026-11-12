import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.377 4.099a.75.75 0 0 1 1.04-.206A9.74 9.74 0 0 1 21.75 12c0 5.385-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12a9.74 9.74 0 0 1 4.333-8.107.75.75 0 1 1 .834 1.246 8.25 8.25 0 1 0 9.166 0 .75.75 0 0 1-.206-1.04M12 2.25a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75"
  />
);

export const OffIcon = createIcon(path, "OffIcon");

export default OffIcon;
