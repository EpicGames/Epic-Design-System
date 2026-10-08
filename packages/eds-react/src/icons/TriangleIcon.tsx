import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M10.032 3.996c.858-1.543 3.077-1.543 3.934 0l7.451 13.411c.833 1.5-.251 3.343-1.967 3.343H4.548c-1.715 0-2.8-1.843-1.967-3.343zm2.622.729a.75.75 0 0 0-1.31 0l-7.451 13.41a.75.75 0 0 0 .655 1.115H19.45a.75.75 0 0 0 .656-1.114z"
  />
);

export const TriangleIcon = createIcon(path, "TriangleIcon");

export default TriangleIcon;
