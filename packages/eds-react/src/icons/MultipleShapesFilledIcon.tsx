import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17 12.875a4.125 4.125 0 1 1 0 8.25 4.125 4.125 0 0 1 0-8.25m-7 .375a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-6a.75.75 0 0 1 .75-.75zm2-11a.75.75 0 0 1 .63.345l4.5 7a.75.75 0 0 1-.63 1.155h-9a.75.75 0 0 1-.63-1.155l4.5-7 .056-.077A.75.75 0 0 1 12 2.25"
  />
);

export const MultipleShapesFilledIcon = createIcon(
  path,
  "MultipleShapesFilledIcon"
);

export default MultipleShapesFilledIcon;
