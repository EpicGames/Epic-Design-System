import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.536 19.25a3.751 3.751 0 0 1-7.072 0zM12 2.25a6.7 6.7 0 0 1 2.61.523 4.75 4.75 0 0 0 4.14 7.47v1.397q0 .152.078.283l1.452 2.42c.899 1.5-.182 3.406-1.93 3.407H5.65c-1.749 0-2.829-1.908-1.93-3.407l1.452-2.42a.55.55 0 0 0 .079-.283V9A6.75 6.75 0 0 1 12 2.25m6.499 0a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5"
  />
);

export const BellBadgeFilledIcon = createIcon(path, "BellBadgeFilledIcon");

export default BellBadgeFilledIcon;
