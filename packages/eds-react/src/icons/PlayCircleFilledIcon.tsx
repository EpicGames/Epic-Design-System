import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-1.9 5.833a.75.75 0 0 0-1.1.663v6.508a.75.75 0 0 0 1.1.663l6.148-3.254a.75.75 0 0 0 0-1.326z"
  />
);

export const PlayCircleFilledIcon = createIcon(path, "PlayCircleFilledIcon");

export default PlayCircleFilledIcon;
