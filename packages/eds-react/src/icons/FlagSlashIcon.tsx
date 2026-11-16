import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.75 6.931v5.319h5.318l1.5 1.5H5.75V21a.75.75 0 0 1-1.5 0V5.43zM2.97.97a.75.75 0 0 1 1.06 0l15 15a.75.75 0 1 1-1.06 1.061l-15-15a.75.75 0 0 1 0-1.06M20.106 2.26a.75.75 0 0 1 .48 1.21L16.96 8l3.625 4.531A.751.751 0 0 1 20 13.75h-1.07l-1.5-1.5h1.008l-3.025-3.781a.75.75 0 0 1 0-.938l3.025-3.781H8.932l-1.5-1.5H20z"
  />
);

export const FlagSlashIcon = createIcon(path, "FlagSlashIcon");

export default FlagSlashIcon;
