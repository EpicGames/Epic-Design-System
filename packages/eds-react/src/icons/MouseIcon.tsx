import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25A7.75 7.75 0 0 1 19.75 9v6a7.75 7.75 0 0 1-15.5 0V9A7.75 7.75 0 0 1 12 1.25m0 1.5A6.25 6.25 0 0 0 5.75 9v6a6.25 6.25 0 1 0 12.5 0V9A6.25 6.25 0 0 0 12 2.75m0 3.5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0V7a.75.75 0 0 1 .75-.75"
  />
);

export const MouseIcon = createIcon(path, "MouseIcon");

export default MouseIcon;
