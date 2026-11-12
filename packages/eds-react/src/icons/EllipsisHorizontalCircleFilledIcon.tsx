import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-4.25 8.375a1.375 1.375 0 1 0 0 2.75 1.375 1.375 0 0 0 0-2.75m4.25 0a1.375 1.375 0 1 0 0 2.75 1.375 1.375 0 0 0 0-2.75m4.25 0a1.375 1.375 0 1 0 0 2.75 1.375 1.375 0 0 0 0-2.75"
  />
);

export const EllipsisHorizontalCircleFilledIcon = createIcon(
  path,
  "EllipsisHorizontalCircleFilledIcon"
);

export default EllipsisHorizontalCircleFilledIcon;
