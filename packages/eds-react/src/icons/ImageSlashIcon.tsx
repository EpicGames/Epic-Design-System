import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m2.28 5.462v4.258l2.129-2.13 1.06 1.061-3.189 3.19V18.5c0 .414.336.75.75.75h10.568l1.5 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25V6.432zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v12.068l-1.5-1.5V5.5a.75.75 0 0 0-.75-.75H7.932l-1.5-1.5zM15.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const ImageSlashIcon = createIcon(path, "ImageSlashIcon");

export default ImageSlashIcon;
