import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 2.25a.75.75 0 0 1 .75.75v18a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75m-8.53 5.22a.75.75 0 0 1 1.06 0L17.06 12l-4.53 4.53a.75.75 0 1 1-1.06-1.06l2.72-2.72H2a.75.75 0 0 1 0-1.5h12.19l-2.72-2.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowRightToLineIcon = createIcon(path, "ArrowRightToLineIcon");

export default ArrowRightToLineIcon;
