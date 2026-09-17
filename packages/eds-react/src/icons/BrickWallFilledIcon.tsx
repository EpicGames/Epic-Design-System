import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.25 17.25v3.5H5.5a2.25 2.25 0 0 1-2.25-2.25v-1.25zm6.5 1.25a2.25 2.25 0 0 1-2.25 2.25h-2.75v-3.5h5zm0-2.75h-11v-3h11zm-12.5-3v3h-5v-3zm12.5-1.5h-5v-3h5zm-6.5-3v3h-11v-3zm4.25-5a2.25 2.25 0 0 1 2.25 2.25v1.25h-11v-3.5zM8.25 6.75h-5V5.5A2.25 2.25 0 0 1 5.5 3.25h2.75z"
  />
);

export const BrickWallFilledIcon = createIcon(path, "BrickWallFilledIcon");

export default BrickWallFilledIcon;
