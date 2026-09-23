import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.31 4.704a.751.751 0 0 1 1.38.592L15.814 12l2.874 6.704a.751.751 0 0 1-1.378.592l-2.56-5.976V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 1.5 0v5.679zM8 4.25A2.75 2.75 0 0 1 10.75 7v2a2.74 2.74 0 0 1-.867 2 2.74 2.74 0 0 1 .867 2v4a2.75 2.75 0 1 1-5.5 0v-4c0-.789.334-1.499.866-2a2.74 2.74 0 0 1-.866-2V7A2.75 2.75 0 0 1 8 4.25m0 7.5c-.69 0-1.25.56-1.25 1.25v4a1.25 1.25 0 1 0 2.5 0v-4c0-.69-.56-1.25-1.25-1.25m0-6c-.69 0-1.25.56-1.25 1.25v2a1.25 1.25 0 1 0 2.5 0V7c0-.69-.56-1.25-1.25-1.25"
  />
);

export const Resolution8KIcon = createIcon(path, "Resolution8KIcon");

export default Resolution8KIcon;
