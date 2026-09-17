import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 5.25c.966 0 1.75.784 1.75 1.75v4.5a2.25 2.25 0 0 1-2.25 2.25H5.81l3.72 3.72a.75.75 0 1 1-1.06 1.06L2.94 13l5.53-5.53a.75.75 0 1 1 1.06 1.06l-3.72 3.72H18.5a.75.75 0 0 0 .75-.75V7a.25.25 0 0 0-.25-.25h-2a.75.75 0 0 1 0-1.5z"
  />
);

export const ArrowDownTurnLeftIcon = createIcon(path, "ArrowDownTurnLeftIcon");

export default ArrowDownTurnLeftIcon;
