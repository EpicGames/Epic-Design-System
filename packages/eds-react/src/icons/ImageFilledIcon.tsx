import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-7.91 6.28a2.25 2.25 0 0 0-3.18 0l-2.66 2.66v6.31c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-.31zM15.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const ImageFilledIcon = createIcon(path, "ImageFilledIcon");

export default ImageFilledIcon;
