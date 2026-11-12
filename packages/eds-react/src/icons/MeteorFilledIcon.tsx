import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M3.5 3.5a.397.397 0 0 1 .528-.031l16.224 12.81a2.83 2.83 0 1 1-3.973 3.973L3.469 4.028A.397.397 0 0 1 3.5 3.5m-1 8a.394.394 0 0 1 .526-.029l8.344 6.675a1.582 1.582 0 1 1-2.224 2.223l-6.675-8.343a.394.394 0 0 1 .03-.526m9-9a.394.394 0 0 1 .526-.029l8.344 6.675a1.582 1.582 0 1 1-2.224 2.223l-6.675-8.343a.394.394 0 0 1 .03-.526"
  />
);

export const MeteorFilledIcon = createIcon(path, "MeteorFilledIcon");

export default MeteorFilledIcon;
