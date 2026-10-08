import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75zm10.47 3.72a.75.75 0 1 1 1.06 1.06l-6.53 6.53-3.53-3.53a.75.75 0 1 1 1.06-1.06l2.47 2.47z"
  />
);

export const CheckSquareIcon = createIcon(path, "CheckSquareIcon");

export default CheckSquareIcon;
