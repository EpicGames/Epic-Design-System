import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m1.75 3.5a3 3 0 1 1 0 6h-3v1H13a.75.75 0 0 1 0 1.5h-2.25V17a.75.75 0 0 1-1.5 0v-1.25H8.5a.75.75 0 0 1 0-1.5h.75v-1H8.5a.75.75 0 0 1 0-1.5h.75V8l.004-.077A.75.75 0 0 1 10 7.25zm-3 4.5h3a1.5 1.5 0 0 0 0-3h-3z"
  />
);

export const RubleSignCircleIcon = createIcon(path, "RubleSignCircleIcon");

export default RubleSignCircleIcon;
