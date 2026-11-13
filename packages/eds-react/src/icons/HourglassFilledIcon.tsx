import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 2.25a.75.75 0 0 1 0 1.5h-.25v2.008a3.75 3.75 0 0 1-1.099 2.651l-3.06 3.06a.75.75 0 0 0 0 1.061l3.06 3.06a3.75 3.75 0 0 1 1.099 2.652v2.008H19a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5h.25v-2.008a3.75 3.75 0 0 1 1.099-2.651l3.06-3.06a.75.75 0 0 0 0-1.061L6.35 8.41a3.75 3.75 0 0 1-1.1-2.653V3.75H5a.75.75 0 0 1 0-1.5z"
  />
);

export const HourglassFilledIcon = createIcon(path, "HourglassFilledIcon");

export default HourglassFilledIcon;
