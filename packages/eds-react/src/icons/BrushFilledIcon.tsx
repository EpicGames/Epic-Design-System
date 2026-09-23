import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5 14.75c1.5-1.5 3.246-1.504 4.5-.25s1.25 3-.25 4.5C7.25 21 3 21 3 21c0-.028.007-4.256 2-6.25M18.462 2.918a1.854 1.854 0 0 1 2.62 2.62l-9.285 10.057c-.193-.81-.626-1.544-1.237-2.155-.61-.61-1.346-1.045-2.156-1.238z"
  />
);

export const BrushFilledIcon = createIcon(path, "BrushFilledIcon");

export default BrushFilledIcon;
