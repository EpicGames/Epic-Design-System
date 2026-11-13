import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m4.409 7.59-2.13 2.13v6.31c0 .414.337.75.75.75h10.57l1.5 1.5H5.498a2.25 2.25 0 0 1-2.25-2.25V6.43zm11.62-6.81a2.25 2.25 0 0 1 2.25 2.25v12.068L6.433 3.25zM15.5 7a1.5 1.5 0 1 0 .001 3 1.5 1.5 0 0 0 0-3"
  />
);

export const ImageSlashFilledIcon = createIcon(path, "ImageSlashFilledIcon");

export default ImageSlashFilledIcon;
