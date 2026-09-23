import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-2 5a.75.75 0 0 0-.746.673L9.25 8v3.75H8.5a.75.75 0 0 0 0 1.5h.75v1H8.5a.75.75 0 0 0 0 1.5h.75V17a.75.75 0 0 0 1.5 0v-1.25H13a.75.75 0 0 0 0-1.5h-2.25v-1h3a3 3 0 1 0 0-6zm3.75 1.5a1.5 1.5 0 0 1 0 3h-3v-3z"
  />
);

export const RubleSignCircleFilledIcon = createIcon(
  path,
  "RubleSignCircleFilledIcon"
);

export default RubleSignCircleFilledIcon;
