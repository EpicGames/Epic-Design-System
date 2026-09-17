import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.5 2.5a6 6 0 1 1-2.47 11.47l-.53.53v.5a.5.5 0 0 1-.5.5H9.5V18a.5.5 0 0 1-.5.5H6.5V21a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5v-3.293a.5.5 0 0 1 .146-.354l7.11-7.11A6 6 0 0 1 15.5 2.5m0 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5"
  />
);

export const KeyFilledIcon = createIcon(path, "KeyFilledIcon");

export default KeyFilledIcon;
