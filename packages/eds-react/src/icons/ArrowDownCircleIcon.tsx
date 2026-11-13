import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m0 3.5a.75.75 0 0 1 .75.75v6.19l2.22-2.22a.75.75 0 1 1 1.06 1.06L12 17.06l-4.03-4.03a.75.75 0 1 1 1.06-1.06l2.22 2.22V8a.75.75 0 0 1 .75-.75"
  />
);

export const ArrowDownCircleIcon = createIcon(path, "ArrowDownCircleIcon");

export default ArrowDownCircleIcon;
