import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 7.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 7.25zm-4-4a2.25 2.25 0 0 1 2.25 2.25v.25H9.5A3.75 3.75 0 0 0 5.75 9.5v7.25H5.5a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 5.5 3.25z"
  />
);

export const StackedSquaresFilledIcon = createIcon(
  path,
  "StackedSquaresFilledIcon"
);

export default StackedSquaresFilledIcon;
