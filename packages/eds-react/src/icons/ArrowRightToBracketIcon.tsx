import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25H16a.75.75 0 0 1 0-1.5h2.5a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75H16a.75.75 0 0 1 0-1.5zm-8.03 4.22a.75.75 0 0 1 1.06 0L16.06 12l-4.53 4.53a.75.75 0 1 1-1.06-1.06l2.72-2.72H2a.75.75 0 0 1 0-1.5h11.19l-2.72-2.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightToBracketIcon = createIcon(
  path,
  "ArrowRightToBracketIcon"
);

export default ArrowRightToBracketIcon;
