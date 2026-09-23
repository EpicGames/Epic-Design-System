import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17 12.875a4.125 4.125 0 1 1 0 8.25 4.125 4.125 0 0 1 0-8.25m-7 .375a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-6a.75.75 0 0 1 .75-.75zm7 1.125a2.625 2.625 0 1 0 0 5.25 2.625 2.625 0 0 0 0-5.25M4.75 19.25h4.5v-4.5h-4.5zm7.25-17a.75.75 0 0 1 .63.345l4.5 7a.75.75 0 0 1-.63 1.155h-9a.75.75 0 0 1-.63-1.155l4.5-7 .056-.077A.75.75 0 0 1 12 2.25m-3.127 7h6.254L12 4.386z"
  />
);

export const MultipleShapesIcon = createIcon(path, "MultipleShapesIcon");

export default MultipleShapesIcon;
