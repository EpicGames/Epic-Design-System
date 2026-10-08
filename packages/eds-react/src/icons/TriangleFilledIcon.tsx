import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.032 3.996c.858-1.543 3.077-1.543 3.934 0l7.451 13.411c.833 1.5-.251 3.343-1.967 3.343H4.548c-1.715 0-2.8-1.843-1.967-3.343z"
  />
);

export const TriangleFilledIcon = createIcon(path, "TriangleFilledIcon");

export default TriangleFilledIcon;
