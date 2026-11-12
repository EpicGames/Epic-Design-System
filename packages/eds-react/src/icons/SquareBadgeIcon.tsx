import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.316 3.25a4.7 4.7 0 0 0-.506 1.5H5.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-8.31a4.7 4.7 0 0 0 1.5-.506V18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm4.184-1a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5"
  />
);

export const SquareBadgeIcon = createIcon(path, "SquareBadgeIcon");

export default SquareBadgeIcon;
