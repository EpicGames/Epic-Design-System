import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25a7.5 7.5 0 0 1 7.5 7.5v6.5a7.5 7.5 0 0 1-15 0v-6.5a7.5 7.5 0 0 1 7.5-7.5m0 5a.75.75 0 0 0-.75.75v3a.75.75 0 0 0 1.5 0V7a.75.75 0 0 0-.75-.75"
  />
);

export const MouseFilledIcon = createIcon(path, "MouseFilledIcon");

export default MouseFilledIcon;
