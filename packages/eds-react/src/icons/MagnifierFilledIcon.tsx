import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.5 2.25a8.25 8.25 0 0 1 6.796 12.925l4.265 4.264a1.5 1.5 0 1 1-2.122 2.122l-4.264-4.265A8.25 8.25 0 1 1 11.5 2.25m0 1.5a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5"
  />
);

export const MagnifierFilledIcon = createIcon(path, "MagnifierFilledIcon");

export default MagnifierFilledIcon;
