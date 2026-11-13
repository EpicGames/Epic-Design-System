import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7.47 5.47a.75.75 0 1 1 1.06 1.06l-3.72 3.72H17a4.75 4.75 0 0 1 0 9.5.75.75 0 0 1 0-1.5 3.25 3.25 0 0 0 0-6.5H4.81l3.72 3.72a.75.75 0 0 1-1.06 1.06L1.94 11z"
  />
);

export const ArrowTurnUpLeftIcon = createIcon(path, "ArrowTurnUpLeftIcon");

export default ArrowTurnUpLeftIcon;
