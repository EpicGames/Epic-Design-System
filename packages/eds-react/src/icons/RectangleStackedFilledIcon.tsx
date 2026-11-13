import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 9.25a2.25 2.25 0 0 1 2.25 2.25v7a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-7A2.25 2.25 0 0 1 5.5 9.25zm-.5-3a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5zm-2-3a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5z"
  />
);

export const RectangleStackedFilledIcon = createIcon(
  path,
  "RectangleStackedFilledIcon"
);

export default RectangleStackedFilledIcon;
