import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.53 8.47a.75.75 0 1 1-1.06 1.06l-3.72-3.72V20a.75.75 0 0 1-1.5 0V5.81L7.53 9.53a.75.75 0 1 1-1.06-1.06L12 2.94z"
  />
);

export const ArrowUpIcon = createIcon(path, "ArrowUpIcon");

export default ArrowUpIcon;
