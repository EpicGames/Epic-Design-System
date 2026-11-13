import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8 3.25a.75.75 0 0 1 0 1.5H5.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75H8a.75.75 0 0 1 0 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm9.47 4.22a.75.75 0 0 1 1.06 0L23.06 12l-4.53 4.53a.75.75 0 1 1-1.06-1.06l2.72-2.72H8a.75.75 0 0 1 0-1.5h12.19l-2.72-2.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightFromBracketIcon = createIcon(
  path,
  "ArrowRightFromBracketIcon"
);

export default ArrowRightFromBracketIcon;
