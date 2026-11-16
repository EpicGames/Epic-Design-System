import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.5 2.25a8.25 8.25 0 0 1 6.339 13.528l4.691 4.692a.75.75 0 1 1-1.06 1.06l-4.692-4.691A8.25 8.25 0 1 1 11.5 2.25m0 1.5a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5m3 6a.75.75 0 0 1 0 1.5h-6a.75.75 0 0 1 0-1.5z"
  />
);

export const MagnifierMinusIcon = createIcon(path, "MagnifierMinusIcon");

export default MagnifierMinusIcon;
