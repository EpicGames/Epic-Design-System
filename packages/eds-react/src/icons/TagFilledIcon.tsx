import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 2.25a2.25 2.25 0 0 1 2.25 2.25v5.879a2.25 2.25 0 0 1-.66 1.59l-8.5 8.5a2.25 2.25 0 0 1-3.181 0l-5.88-5.878a2.25 2.25 0 0 1 0-3.182l8.5-8.5a2.25 2.25 0 0 1 1.592-.659zM16.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const TagFilledIcon = createIcon(path, "TagFilledIcon");

export default TagFilledIcon;
