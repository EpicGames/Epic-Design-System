import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4.515 2.428a.75.75 0 0 1 .835-.09l17 9a.75.75 0 0 1 0 1.325l-17 9a.75.75 0 0 1-1.062-.9L7.208 12l-2.92-8.762a.75.75 0 0 1 .227-.81m4.026 8.822H12.5a.75.75 0 0 1 0 1.5H8.54l-2.237 6.711 14.093-7.46L6.303 4.538z"
  />
);

export const PaperPlaneIcon = createIcon(path, "PaperPlaneIcon");

export default PaperPlaneIcon;
