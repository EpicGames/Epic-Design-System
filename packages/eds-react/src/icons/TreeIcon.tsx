import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.527 2.418a.75.75 0 0 1 1.004.052l6 6A.75.75 0 0 1 18 9.75h-1.69l3.72 3.72a.75.75 0 0 1-.53 1.28h-1.69l3.72 3.72a.75.75 0 0 1-.53 1.28h-8.25V21a.75.75 0 0 1-1.5 0v-1.25H3a.75.75 0 0 1-.531-1.28l3.72-3.72H4.5a.751.751 0 0 1-.53-1.28l3.72-3.72H6a.751.751 0 0 1-.53-1.28l6-6zM7.81 8.25H9.5a.75.75 0 0 1 .53 1.28l-3.72 3.72H8a.75.75 0 0 1 .53 1.28l-3.72 3.72h14.38l-3.72-3.72a.75.75 0 0 1 .53-1.28h1.69l-3.72-3.72a.75.75 0 0 1 .53-1.28h1.69L12 4.06z"
  />
);

export const TreeIcon = createIcon(path, "TreeIcon");

export default TreeIcon;
