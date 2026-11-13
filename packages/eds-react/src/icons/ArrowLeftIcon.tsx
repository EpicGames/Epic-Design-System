import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.47 6.47a.75.75 0 1 1 1.06 1.06l-3.72 3.72H20a.75.75 0 0 1 0 1.5H5.81l3.72 3.72a.75.75 0 1 1-1.06 1.06L2.94 12z"
  />
);

export const ArrowLeftIcon = createIcon(path, "ArrowLeftIcon");

export default ArrowLeftIcon;
