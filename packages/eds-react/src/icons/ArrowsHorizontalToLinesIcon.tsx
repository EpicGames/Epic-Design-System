import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 3.25a.75.75 0 0 1 .75.75v16a.75.75 0 0 1-1.5 0V4A.75.75 0 0 1 4 3.25m16 0a.75.75 0 0 1 .75.75v16a.75.75 0 0 1-1.5 0V4a.75.75 0 0 1 .75-.75m-6.03 6.22a.75.75 0 0 1 1.06 0L17.56 12l-2.53 2.53a.75.75 0 1 1-1.06-1.06l.72-.72H9.31l.72.72a.75.75 0 1 1-1.06 1.06L6.44 12l2.53-2.53a.75.75 0 1 1 1.06 1.06l-.72.72h5.38l-.72-.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowsHorizontalToLinesIcon = createIcon(
  path,
  "ArrowsHorizontalToLinesIcon"
);

export default ArrowsHorizontalToLinesIcon;
