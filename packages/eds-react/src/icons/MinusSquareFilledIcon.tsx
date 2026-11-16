import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-10.5 8a.75.75 0 0 0 0 1.5h8a.75.75 0 0 0 0-1.5z"
  />
);

export const MinusSquareFilledIcon = createIcon(path, "MinusSquareFilledIcon");

export default MinusSquareFilledIcon;
