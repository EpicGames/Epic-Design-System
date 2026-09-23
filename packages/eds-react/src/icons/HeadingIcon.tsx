import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8 3.25a.75.75 0 0 1 0 1.5H6.75v6.5h10.5v-6.5H16a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 0 1.5h-1.25v14.5H20a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5h1.25v-6.5H6.75v6.5H8a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5h1.25V4.75H4a.75.75 0 0 1 0-1.5z"
  />
);

export const HeadingIcon = createIcon(path, "HeadingIcon");

export default HeadingIcon;
