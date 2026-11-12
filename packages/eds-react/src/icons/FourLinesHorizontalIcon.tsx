import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 20.25a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5zm0-6a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5zm0-6a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5zm0-6a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5z"
  />
);

export const FourLinesHorizontalIcon = createIcon(
  path,
  "FourLinesHorizontalIcon"
);

export default FourLinesHorizontalIcon;
