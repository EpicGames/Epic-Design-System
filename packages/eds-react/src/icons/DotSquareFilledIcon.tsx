import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"
  />
);

export const DotSquareFilledIcon = createIcon(path, "DotSquareFilledIcon");

export default DotSquareFilledIcon;
