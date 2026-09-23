import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6.076 10.254A.75.75 0 0 1 6.75 11v1c0 2.9 2.35 5.25 5.25 5.25h2.325a3.751 3.751 0 1 1 0 1.5H12a6.74 6.74 0 0 1-5.25-2.509V20a.75.75 0 0 1-1.5 0v-9a.75.75 0 0 1 .75-.75zM18 15.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5M7.97 2.97a.75.75 0 1 1 1.06 1.06L7.06 6l1.97 1.97a.75.75 0 0 1-1.06 1.06L6 7.06 4.03 9.03a.75.75 0 0 1-1.06-1.06L4.94 6 2.97 4.03a.75.75 0 1 1 1.06-1.06L6 4.94z"
  />
);

export const MergeXMarkIcon = createIcon(path, "MergeXMarkIcon");

export default MergeXMarkIcon;
