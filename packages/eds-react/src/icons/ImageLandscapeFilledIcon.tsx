import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.26 2.26 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM7.53 9.47a.75.75 0 0 0-1.004-.052l-.056.052-2.72 2.72v5.31c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-.31l-4.72-4.72a.75.75 0 0 0-1.004-.052l-.056.052-1.97 1.97zM16.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const ImageLandscapeFilledIcon = createIcon(
  path,
  "ImageLandscapeFilledIcon"
);

export default ImageLandscapeFilledIcon;
