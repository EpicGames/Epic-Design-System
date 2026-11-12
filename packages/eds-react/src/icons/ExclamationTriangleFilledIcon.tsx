import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.033 3.996c.857-1.543 3.077-1.543 3.934 0l7.451 13.411c.833 1.5-.252 3.343-1.967 3.343H4.55c-1.715 0-2.8-1.843-1.967-3.343zM12 16a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-7.5c-.664 0-1.177.582-1.095 1.24l.533 4.264a.567.567 0 0 0 1.124 0l.533-4.264A1.103 1.103 0 0 0 12 8.5"
  />
);

export const ExclamationTriangleFilledIcon = createIcon(
  path,
  "ExclamationTriangleFilledIcon"
);

export default ExclamationTriangleFilledIcon;
