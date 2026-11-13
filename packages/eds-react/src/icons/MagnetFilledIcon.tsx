import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m10.999 9.06-3.12 3.118a2.787 2.787 0 0 0 3.942 3.942l3.12-3.12 3.403 3.405-3.119 3.12A7.601 7.601 0 0 1 4.476 8.774l3.118-3.12zm7.286.596a1.5 1.5 0 0 1 2.12 0l1.284 1.282a1.5 1.5 0 0 1 0 2.122l-2.284 2.284-3.404-3.404zM10.939 2.31a1.5 1.5 0 0 1 2.122 0l1.282 1.283a1.5 1.5 0 0 1 0 2.122L12.06 7.999 8.655 4.594z"
  />
);

export const MagnetFilledIcon = createIcon(path, "MagnetFilledIcon");

export default MagnetFilledIcon;
