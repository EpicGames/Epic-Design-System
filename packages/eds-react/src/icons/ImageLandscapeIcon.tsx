import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 14.31v3.19c0 .414.336.75.75.75h14.69L15 14.06l-1.97 1.97a.75.75 0 0 1-1.06 0L7 11.06zm.75-8.56a.75.75 0 0 0-.75.75v5.69l2.72-2.72.056-.052a.75.75 0 0 1 1.004.052l4.97 4.97 1.97-1.97.056-.052a.75.75 0 0 1 1.004.052l4.72 4.72V6.5a.75.75 0 0 0-.75-.75zM16.5 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const ImageLandscapeIcon = createIcon(path, "ImageLandscapeIcon");

export default ImageLandscapeIcon;
