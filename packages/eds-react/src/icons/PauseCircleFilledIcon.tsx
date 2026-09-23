import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-2.5 6a.75.75 0 0 0-.75.75v6c0 .414.336.75.75.75h.75A.75.75 0 0 0 11 15V9a.75.75 0 0 0-.75-.75zm4.25 0A.75.75 0 0 0 13 9v6c0 .414.336.75.75.75h.75a.75.75 0 0 0 .75-.75V9a.75.75 0 0 0-.75-.75z"
  />
);

export const PauseCircleFilledIcon = createIcon(path, "PauseCircleFilledIcon");

export default PauseCircleFilledIcon;
