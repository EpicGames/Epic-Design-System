import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21.75 18.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-6.75h19.5zM8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v1.75H2.25V5.5A2.25 2.25 0 0 1 4.5 3.25z"
  />
);

export const FolderClosedFilledIcon = createIcon(
  path,
  "FolderClosedFilledIcon"
);

export default FolderClosedFilledIcon;
