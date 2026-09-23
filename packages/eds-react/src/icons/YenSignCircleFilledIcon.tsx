import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m3.45 5.15a.75.75 0 0 0-1.05.15l-2.4 3.2-2.4-3.2a.75.75 0 0 0-1.2.9l2.1 2.8h-1a.75.75 0 0 0 0 1.5h1.75v1.5H9.5a.75.75 0 0 0 0 1.5h1.75V17a.75.75 0 0 0 1.5 0v-1.25h1.75a.75.75 0 0 0 0-1.5h-1.75v-1.5h1.75a.75.75 0 0 0 0-1.5h-1l2.1-2.8a.75.75 0 0 0-.15-1.05"
  />
);

export const YenSignCircleFilledIcon = createIcon(
  path,
  "YenSignCircleFilledIcon"
);

export default YenSignCircleFilledIcon;
