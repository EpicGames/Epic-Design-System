import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-1.888 6.718a1.67 1.67 0 0 0-1.144 1.144L7 17l6.888-1.968a1.67 1.67 0 0 0 1.144-1.144L17 7zM12 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
  />
);

export const CompassFilledIcon = createIcon(path, "CompassFilledIcon");

export default CompassFilledIcon;
