import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.82 9.25c.183 0 .35.104.43.268l1.771 3.57 3.958.577a.482.482 0 0 1 .266.821l-2.863 2.778.676 3.924a.482.482 0 0 1-.697.507l-3.54-1.855-3.54 1.855a.481.481 0 0 1-.698-.508l.676-3.923-2.864-2.778a.481.481 0 0 1 .266-.82l3.958-.578 1.77-3.57.036-.059a.48.48 0 0 1 .395-.209m11.65-.78a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 1 1-1.06-1.06zm0-6a.75.75 0 1 1 1.06 1.06l-6.5 6.5a.75.75 0 1 1-1.06-1.06zm-6 0a.75.75 0 1 1 1.06 1.06l-3.5 3.5a.75.75 0 1 1-1.06-1.06z"
  />
);

export const StarTrailFilledIcon = createIcon(path, "StarTrailFilledIcon");

export default StarTrailFilledIcon;
