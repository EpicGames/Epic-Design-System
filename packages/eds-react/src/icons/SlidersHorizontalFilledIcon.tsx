import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9 13.5a3.5 3.5 0 0 1 3.418 2.75H21a.75.75 0 0 1 0 1.5h-8.582a3.5 3.5 0 0 1-6.836 0H3a.75.75 0 0 1 0-1.5h2.582A3.5 3.5 0 0 1 9 13.5m6-10a3.5 3.5 0 0 1 3.418 2.75H21a.75.75 0 0 1 0 1.5h-2.582a3.5 3.5 0 0 1-6.836 0H3a.75.75 0 0 1 0-1.5h8.582A3.5 3.5 0 0 1 15 3.5"
  />
);

export const SlidersHorizontalFilledIcon = createIcon(
  path,
  "SlidersHorizontalFilledIcon"
);

export default SlidersHorizontalFilledIcon;
