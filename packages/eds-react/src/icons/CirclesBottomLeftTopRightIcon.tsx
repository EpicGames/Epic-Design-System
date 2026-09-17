import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a5.75 5.75 0 0 1 1.54 11.291 5.76 5.76 0 0 1-3.999 3.999 5.752 5.752 0 1 1-7.082-7.082 5.76 5.76 0 0 1 3.999-3.999A5.75 5.75 0 0 1 16 2.25m-9.747 9.875A4.251 4.251 0 0 0 8 20.25a4.25 4.25 0 0 0 3.874-2.504 5.747 5.747 0 0 1-5.621-5.621m4-4A4.26 4.26 0 0 0 7.75 12a4.25 4.25 0 0 0 8.124 1.746 5.747 5.747 0 0 1-5.621-5.621M16 3.75A4.25 4.25 0 0 0 11.75 8 4.25 4.25 0 1 0 16 3.75"
  />
);

export const CirclesBottomLeftTopRightIcon = createIcon(
  path,
  "CirclesBottomLeftTopRightIcon"
);

export default CirclesBottomLeftTopRightIcon;
