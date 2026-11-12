import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.568 13.75H5.75V21a.75.75 0 0 1-1.5 0V5.43zM2.97.97a.75.75 0 0 1 1.06 0l15 15a.75.75 0 1 1-1.06 1.06l-15-15a.75.75 0 0 1 0-1.06m17.136 1.288a.75.75 0 0 1 .48 1.21L16.96 8l3.625 4.531A.751.751 0 0 1 20 13.75h-1.07L7.43 2.25H20z"
  />
);

export const FlagSlashFilledIcon = createIcon(path, "FlagSlashFilledIcon");

export default FlagSlashFilledIcon;
