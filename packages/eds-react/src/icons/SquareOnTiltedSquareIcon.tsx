import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 7.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 7.25zm-9 1.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75zm3.1-6.434a2.25 2.25 0 0 1 2.755 1.59l.495 1.844h-1.553l-.39-1.456a.75.75 0 0 0-.919-.53l-8.693 2.33a.75.75 0 0 0-.53.918l1.985 7.41v3.066a2.24 2.24 0 0 1-1.104-1.394L2.316 7.4a2.25 2.25 0 0 1 1.591-2.756z"
  />
);

export const SquareOnTiltedSquareIcon = createIcon(
  path,
  "SquareOnTiltedSquareIcon"
);

export default SquareOnTiltedSquareIcon;
