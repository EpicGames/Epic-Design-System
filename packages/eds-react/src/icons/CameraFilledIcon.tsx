import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.379 3.25a2.25 2.25 0 0 1 1.59.66l1.342 1.34H19.5a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 5.25h2.19l1.34-1.34a2.25 2.25 0 0 1 1.591-.66zM12 8.75a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5"
  />
);

export const CameraFilledIcon = createIcon(path, "CameraFilledIcon");

export default CameraFilledIcon;
