import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 7.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 7.25zm-5.9-4.934a2.25 2.25 0 0 1 2.755 1.59l.495 1.844H9.5A3.75 3.75 0 0 0 5.75 9.5v7.988a2.24 2.24 0 0 1-1.104-1.394l-2.33-8.693a2.25 2.25 0 0 1 1.591-2.756z"
  />
);

export const SquareOnTiltedSquareFilledIcon = createIcon(
  path,
  "SquareOnTiltedSquareFilledIcon"
);

export default SquareOnTiltedSquareFilledIcon;
