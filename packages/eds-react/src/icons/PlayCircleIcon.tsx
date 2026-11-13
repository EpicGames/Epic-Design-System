import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5M9 8.746a.75.75 0 0 1 1.1-.663l6.148 3.254a.75.75 0 0 1 0 1.326l-6.147 3.254A.75.75 0 0 1 9 15.254z"
  />
);

export const PlayCircleIcon = createIcon(path, "PlayCircleIcon");

export default PlayCircleIcon;
