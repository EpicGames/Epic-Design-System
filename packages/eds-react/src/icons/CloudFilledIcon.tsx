import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13 3.25a6.75 6.75 0 0 1 6.725 7.324A4.75 4.75 0 0 1 18 19.75H7a5.75 5.75 0 0 1-.527-11.476A6.75 6.75 0 0 1 13 3.25"
  />
);

export const CloudFilledIcon = createIcon(path, "CloudFilledIcon");

export default CloudFilledIcon;
