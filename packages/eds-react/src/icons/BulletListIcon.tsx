import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3 18a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18 .25a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5zM3 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18 .25a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5zM3 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2m18 .25a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5z"
  />
);

export const BulletListIcon = createIcon(path, "BulletListIcon");

export default BulletListIcon;
