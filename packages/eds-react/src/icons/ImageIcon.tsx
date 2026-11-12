import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-8.97 7.34a.75.75 0 0 0-1.06 0l-3.72 3.72v4.19c0 .414.336.75.75.75h12.69zM5.5 4.75a.75.75 0 0 0-.75.75v6.69l2.66-2.66a2.25 2.25 0 0 1 3.18 0l8.66 8.66V5.5a.75.75 0 0 0-.75-.75zM15.5 7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const ImageIcon = createIcon(path, "ImageIcon");

export default ImageIcon;
