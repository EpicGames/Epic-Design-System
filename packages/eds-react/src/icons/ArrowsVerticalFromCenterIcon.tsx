import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.53 5.47a.75.75 0 1 1-1.06 1.06l-1.72-1.72v14.38l1.72-1.72a.75.75 0 1 1 1.06 1.06L12 22.06l-3.53-3.53a.75.75 0 1 1 1.06-1.06l1.72 1.72V4.81L9.53 6.53a.75.75 0 1 1-1.06-1.06L12 1.94z"
  />
);

export const ArrowsVerticalFromCenterIcon = createIcon(
  path,
  "ArrowsVerticalFromCenterIcon"
);

export default ArrowsVerticalFromCenterIcon;
