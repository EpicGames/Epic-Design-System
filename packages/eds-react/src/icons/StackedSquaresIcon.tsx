import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 7.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 7.25zm-9 1.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75zm5-5.5a2.25 2.25 0 0 1 2.25 2.25v.25h-1.5V5.5a.75.75 0 0 0-.75-.75h-9a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h.25v1.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 5.5 3.25z"
  />
);

export const StackedSquaresIcon = createIcon(path, "StackedSquaresIcon");

export default StackedSquaresIcon;
