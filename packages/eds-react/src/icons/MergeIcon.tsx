import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 2.25a3.75 3.75 0 0 1 .75 7.425V12c0 2.9 2.35 5.25 5.25 5.25h2.325a3.751 3.751 0 1 1 0 1.5H12a6.74 6.74 0 0 1-5.25-2.509V20a.75.75 0 0 1-1.5 0V9.675A3.751 3.751 0 0 1 6 2.25m12 13.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m-12-12a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
  />
);

export const MergeIcon = createIcon(path, "MergeIcon");

export default MergeIcon;
