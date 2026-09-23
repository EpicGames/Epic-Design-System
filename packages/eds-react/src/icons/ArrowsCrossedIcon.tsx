import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.03 4.97a.75.75 0 1 1-1.06 1.06l-1.22-1.22v6.44h6.44l-1.22-1.22a.75.75 0 1 1 1.06-1.06L22.06 12l-3.03 3.03a.75.75 0 1 1-1.06-1.06l1.22-1.22h-6.44v6.44l1.22-1.22a.75.75 0 1 1 1.06 1.06L12 22.06l-3.03-3.03a.75.75 0 1 1 1.06-1.06l1.22 1.22v-6.44H4.81l1.22 1.22a.75.75 0 1 1-1.06 1.06L1.94 12l3.03-3.03a.75.75 0 1 1 1.06 1.06l-1.22 1.22h6.44V4.81l-1.22 1.22a.75.75 0 1 1-1.06-1.06L12 1.94z"
  />
);

export const ArrowsCrossedIcon = createIcon(path, "ArrowsCrossedIcon");

export default ArrowsCrossedIcon;
