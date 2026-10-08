import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A7.75 7.75 0 0 1 19.75 10v11a.75.75 0 0 1-1.2.6l-1.48-1.11-2.04 2.04a.75.75 0 0 1-1.06 0L12 20.56l-1.97 1.97a.75.75 0 0 1-1.06 0l-2.041-2.04L5.45 21.6a.75.75 0 0 1-1.2-.6V10A7.75 7.75 0 0 1 12 2.25M9.5 9.125a1.375 1.375 0 1 0 0 2.75 1.375 1.375 0 0 0 0-2.75m5 0a1.375 1.375 0 1 0 0 2.75 1.375 1.375 0 0 0 0-2.75"
  />
);

export const GhostFilledIcon = createIcon(path, "GhostFilledIcon");

export default GhostFilledIcon;
