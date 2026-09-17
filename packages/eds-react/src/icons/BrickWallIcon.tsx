import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-2.75 16h2.75a.75.75 0 0 0 .75-.75v-1.75h-3.5zm-11-.75c0 .414.336.75.75.75h8.75v-2.5h-9.5zm0-3.25h3.5v-2.5h-3.5zm5 0h9.5v-2.5h-9.5zm-5-4h9.5v-2.5h-9.5zm11 0h3.5v-2.5h-3.5zM5.5 4.75a.75.75 0 0 0-.75.75v1.75h3.5v-2.5zm4.25 2.5h9.5V5.5a.75.75 0 0 0-.75-.75H9.75z"
  />
);

export const BrickWallIcon = createIcon(path, "BrickWallIcon");

export default BrickWallIcon;
