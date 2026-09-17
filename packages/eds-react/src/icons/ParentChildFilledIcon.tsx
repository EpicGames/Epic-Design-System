import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.5 14.25a.75.75 0 0 1 .692 1.037l-.044.09v.002l-.007.009-.02.037a26 26 0 0 0-.342.62c-.208.394-.44.86-.579 1.223-.252.66-.43 1.59-.546 2.395a24 24 0 0 0-.148 1.29l-.006.077-.002.019v.006a.75.75 0 0 1-.748.695H2a.75.75 0 0 1-.728-.932L2.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm8.234 2a2.75 2.75 0 0 1 2.729 2.41l.281 2.247a.75.75 0 0 1-.744.843h-9a.75.75 0 0 1-.744-.843l.281-2.248a2.75 2.75 0 0 1 2.728-2.409zm-2.234-8a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5m-9.5-6a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const ParentChildFilledIcon = createIcon(path, "ParentChildFilledIcon");

export default ParentChildFilledIcon;
