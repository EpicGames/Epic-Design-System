import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 20.25a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5zm-.5-6a2.25 2.25 0 0 1 2.25 2.25V18a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-1.5a2.25 2.25 0 0 1 2.25-2.25zM12 1c2 0 3.5 1.343 3.5 3 0 1.742-1.137 5.76-1.43 8.75H9.93C9.638 9.76 8.5 5.742 8.5 4c0-1.657 1.5-3 3.5-3"
  />
);

export const StampFilledIcon = createIcon(path, "StampFilledIcon");

export default StampFilledIcon;
