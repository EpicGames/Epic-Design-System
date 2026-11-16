import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m2.25-9.5a2.25 2.25 0 0 1 2.25 2.25v6.062a6.5 6.5 0 0 0-1.5-1.079V6.5a.75.75 0 0 0-.75-.75h-15a.75.75 0 0 0-.75.75v5.69l2.72-2.72.056-.052a.75.75 0 0 1 1.004.052l4.258 4.257a6.5 6.5 0 0 0-.692 1.43L7 11.06l-3.25 3.25v3.19c0 .414.336.75.75.75h6.327c.08.523.224 1.026.422 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM16.5 8a1.5 1.5 0 0 1 .825 2.752l-.075-.002a6.5 6.5 0 0 0-1.325.135A1.5 1.5 0 0 1 16.5 8"
  />
);

export const ImageLandscapeMagnifierIcon = createIcon(
  path,
  "ImageLandscapeMagnifierIcon"
);

export default ImageLandscapeMagnifierIcon;
