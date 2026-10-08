import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25c.199 0 .39.08.53.22l3.78 3.78h3.19a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 5.25h3.19l3.78-3.78.114-.094A.75.75 0 0 1 12 1.25m-4.47 9.22a.75.75 0 0 0-1.004-.052l-.056.052-2.72 2.72v5.31c0 .414.336.75.75.75h11.81zM16.5 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.81 5.25h4.38L12 3.06z"
  />
);

export const PosterFilledIcon = createIcon(path, "PosterFilledIcon");

export default PosterFilledIcon;
