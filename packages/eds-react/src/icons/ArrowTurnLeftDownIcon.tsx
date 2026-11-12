import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 3.25a.75.75 0 0 1 0 1.5h-5.5a.75.75 0 0 0-.75.75v12.69l3.72-3.72a.75.75 0 0 1 1.06 1.06L11 21.06l-5.53-5.53a.75.75 0 1 1 1.06-1.06l3.72 3.72V5.5a2.25 2.25 0 0 1 2.25-2.25z"
  />
);

export const ArrowTurnLeftDownIcon = createIcon(path, "ArrowTurnLeftDownIcon");

export default ArrowTurnLeftDownIcon;
