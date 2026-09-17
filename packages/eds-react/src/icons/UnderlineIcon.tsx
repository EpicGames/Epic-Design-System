import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 19.25a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5zm-12-16a.75.75 0 0 1 0 1.5H6.75V11a5.25 5.25 0 1 0 10.5 0V4.75H16a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 0 1.5h-1.25V11a6.75 6.75 0 0 1-13.5 0V4.75H4a.75.75 0 0 1 0-1.5z"
  />
);

export const UnderlineIcon = createIcon(path, "UnderlineIcon");

export default UnderlineIcon;
