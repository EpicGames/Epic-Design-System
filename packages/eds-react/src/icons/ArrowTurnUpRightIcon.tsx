import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.47 5.47a.75.75 0 0 1 1.06 0L22.06 11l-5.53 5.53a.75.75 0 0 1-1.06-1.06l3.72-3.72H7a3.25 3.25 0 0 0 0 6.5.75.75 0 0 1 0 1.5 4.75 4.75 0 0 1 0-9.5h12.19l-3.72-3.72a.75.75 0 0 1 0-1.06"
  />
);

export const ArrowTurnUpRightIcon = createIcon(path, "ArrowTurnUpRightIcon");

export default ArrowTurnUpRightIcon;
