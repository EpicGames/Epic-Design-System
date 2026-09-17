import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25a.75.75 0 0 1 .75.75v14.19l3.72-3.72a.75.75 0 1 1 1.06 1.06L12 21.06l-5.53-5.53a.75.75 0 1 1 1.06-1.06l3.72 3.72V4a.75.75 0 0 1 .75-.75"
  />
);

export const ArrowDownIcon = createIcon(path, "ArrowDownIcon");

export default ArrowDownIcon;
