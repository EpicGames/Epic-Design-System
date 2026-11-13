import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.316 3.25a4.75 4.75 0 0 0 6.434 6.434V18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm4.184-1a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5"
  />
);

export const SquareBadgeFilledIcon = createIcon(path, "SquareBadgeFilledIcon");

export default SquareBadgeFilledIcon;
