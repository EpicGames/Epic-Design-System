import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25c.199 0 .39.08.53.22l3.78 3.78h3.19a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 5.25h3.19l3.78-3.78.114-.094A.75.75 0 0 1 12 1.25M3.75 15.31v3.19c0 .414.336.75.75.75h9.69L7 12.06zm.75-8.56a.75.75 0 0 0-.75.75v5.69l2.72-2.72.056-.052a.75.75 0 0 1 1.004.052l8.78 8.78h3.19a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75zM16.5 9a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M9.81 5.25h4.38L12 3.06z"
  />
);

export const PosterIcon = createIcon(path, "PosterIcon");

export default PosterIcon;
