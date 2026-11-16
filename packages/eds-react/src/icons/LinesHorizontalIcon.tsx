import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21 18.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zm0-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zm0-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const LinesHorizontalIcon = createIcon(path, "LinesHorizontalIcon");

export default LinesHorizontalIcon;
