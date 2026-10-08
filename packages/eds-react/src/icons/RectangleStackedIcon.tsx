import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 9.25a2.25 2.25 0 0 1 2.25 2.25v7a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-7A2.25 2.25 0 0 1 5.5 9.25zm-13 1.5a.75.75 0 0 0-.75.75v7c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-7a.75.75 0 0 0-.75-.75zM18 6.25a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5zm-2-3a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5z"
  />
);

export const RectangleStackedIcon = createIcon(path, "RectangleStackedIcon");

export default RectangleStackedIcon;
