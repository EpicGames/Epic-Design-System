import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 2.25a.75.75 0 0 1 .75.75v18a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 4 2.25m7.47 5.22a.75.75 0 1 1 1.06 1.06l-2.72 2.72H22a.75.75 0 0 1 0 1.5H9.81l2.72 2.72a.75.75 0 1 1-1.06 1.06L6.94 12z"
  />
);

export const ArrowLeftToLineIcon = createIcon(path, "ArrowLeftToLineIcon");

export default ArrowLeftToLineIcon;
