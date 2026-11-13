import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 19.25a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5zM14.53 8.97a.75.75 0 1 1-1.06 1.06l-.72-.72v5.38l.72-.72a.75.75 0 1 1 1.06 1.06L12 17.56l-2.53-2.53a.75.75 0 1 1 1.06-1.06l.72.72V9.31l-.72.72a.75.75 0 1 1-1.06-1.06L12 6.44zM20 3.25a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5z"
  />
);

export const ArrowsVerticalToLinesIcon = createIcon(
  path,
  "ArrowsVerticalToLinesIcon"
);

export default ArrowsVerticalToLinesIcon;
