import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75V16c0 .414.336.75.75.75h13.75V5.5a.75.75 0 0 0-.75-.75zm3.026 3.668a.75.75 0 0 1 1.004.052l6.78 6.78H6.25v-4.56l2.22-2.22zM15.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const ImagePolaroidFilledIcon = createIcon(
  path,
  "ImagePolaroidFilledIcon"
);

export default ImagePolaroidFilledIcon;
