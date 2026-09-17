import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m2.729 9.948a1.5 1.5 0 0 1-1.03 1.03L7.5 16.5l1.771-6.198a1.5 1.5 0 0 1 1.03-1.03L16.5 7.5zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const CompassIcon = createIcon(path, "CompassIcon");

export default CompassIcon;
