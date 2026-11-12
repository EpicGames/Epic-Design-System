import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 7.5 3.25zm-15 2A2.25 2.25 0 0 1 3.75 7.5v9a2.25 2.25 0 0 1-2.25 2.25H1a.75.75 0 0 1 0-1.5h.5a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75H1a.75.75 0 0 1 0-1.5zm21.5 0a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h.5a.75.75 0 0 1 0 1.5h-.5a2.25 2.25 0 0 1-2.25-2.25v-9a2.25 2.25 0 0 1 2.25-2.25z"
  />
);

export const ImageCarouselFilledIcon = createIcon(
  path,
  "ImageCarouselFilledIcon"
);

export default ImageCarouselFilledIcon;
