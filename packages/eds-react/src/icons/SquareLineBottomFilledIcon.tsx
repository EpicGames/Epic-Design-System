import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM8 15.25a.75.75 0 0 0 0 1.5h8a.75.75 0 0 0 0-1.5z"
  />
);

export const SquareLineBottomFilledIcon = createIcon(
  path,
  "SquareLineBottomFilledIcon"
);

export default SquareLineBottomFilledIcon;
