import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 3.25a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0V4.75h-6.5v14.5H14a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5h1.25V4.75h-6.5V6a.75.75 0 0 1-1.5 0V4A.75.75 0 0 1 4 3.25z"
  />
);

export const TextIcon = createIcon(path, "TextIcon");

export default TextIcon;
