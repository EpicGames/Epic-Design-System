import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17 2.25a3.75 3.75 0 1 1-2.951 6.063L8.62 11.027a3.75 3.75 0 0 1 0 1.945l5.428 2.714a3.75 3.75 0 1 1-.67 1.342l-5.429-2.714a3.75 3.75 0 1 1 0-4.628l5.428-2.714A3.75 3.75 0 0 1 17 2.25"
  />
);

export const NodeFilledIcon = createIcon(path, "NodeFilledIcon");

export default NodeFilledIcon;
