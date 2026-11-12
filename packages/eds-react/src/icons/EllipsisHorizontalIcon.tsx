import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4m7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4m7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4"
  />
);

export const EllipsisHorizontalIcon = createIcon(
  path,
  "EllipsisHorizontalIcon"
);

export default EllipsisHorizontalIcon;
