import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m.416 9.689a.81.81 0 0 0-.478.477l-2.734 7.347A8.25 8.25 0 0 0 19.763 9.204zM12 3.75a8.25 8.25 0 0 0-7.764 11.045l7.348-2.733a.81.81 0 0 0 .478-.478l2.733-7.348A8.2 8.2 0 0 0 12 3.75"
  />
);

export const CircleRadialStreaksIcon = createIcon(
  path,
  "CircleRadialStreaksIcon"
);

export default CircleRadialStreaksIcon;
