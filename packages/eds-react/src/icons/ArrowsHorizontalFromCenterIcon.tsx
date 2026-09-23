import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.47 8.47a.75.75 0 0 1 1.06 0L22.06 12l-3.53 3.53a.75.75 0 1 1-1.06-1.06l1.72-1.72H4.81l1.72 1.72a.75.75 0 1 1-1.06 1.06L1.94 12l3.53-3.53a.75.75 0 1 1 1.06 1.06l-1.72 1.72h14.38l-1.72-1.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowsHorizontalFromCenterIcon = createIcon(
  path,
  "ArrowsHorizontalFromCenterIcon"
);

export default ArrowsHorizontalFromCenterIcon;
