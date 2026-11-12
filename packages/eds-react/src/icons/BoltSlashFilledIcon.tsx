import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m14.226 17.408-4.673 5.1a.75.75 0 0 1-1.28-.69l1.767-7.068H4a.751.751 0 0 1-.553-1.257L6.73 9.912zM2.47 2.469a.75.75 0 0 1 1.06 0l18 18a.75.75 0 0 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m11.977-.976a.75.75 0 0 1 1.28.689L13.96 9.25H20a.75.75 0 0 1 .553 1.257l-3.283 3.581-7.497-7.496z"
  />
);

export const BoltSlashFilledIcon = createIcon(path, "BoltSlashFilledIcon");

export default BoltSlashFilledIcon;
