import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.409 2.53a2.25 2.25 0 0 1 3.182 0l2.878 2.88a2.25 2.25 0 0 1 0 3.181L8.592 21.47a2.25 2.25 0 0 1-3.182 0l-2.88-2.88a2.25 2.25 0 0 1 0-3.182L3.94 14l2.03 2.03a.75.75 0 0 0 1.06-1.06L5 12.94 6.94 11l2.03 2.03a.75.75 0 0 0 1.06-1.06L8 9.94 9.94 8l2.03 2.03a.75.75 0 0 0 1.06-1.06L11 6.94 12.94 5l2.03 2.03a.75.75 0 0 0 1.06-1.06L14 3.94z"
  />
);

export const RulerFilledIcon = createIcon(path, "RulerFilledIcon");

export default RulerFilledIcon;
