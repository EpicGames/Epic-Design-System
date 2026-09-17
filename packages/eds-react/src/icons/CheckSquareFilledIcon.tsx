import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-1.47 5.22a.75.75 0 0 0-1.06 0l-5.47 5.47-2.47-2.47a.75.75 0 1 0-1.06 1.06l3.53 3.53 6.53-6.53a.75.75 0 0 0 0-1.06"
  />
);

export const CheckSquareFilledIcon = createIcon(path, "CheckSquareFilledIcon");

export default CheckSquareFilledIcon;
