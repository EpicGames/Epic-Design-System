import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.75 18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25V9.75h17.5zM10 12.25a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5zm9.5-9a2.25 2.25 0 0 1 2.25 2.25v2a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-2A2.25 2.25 0 0 1 4.5 3.25z"
  />
);

export const ArchiveFilledIcon = createIcon(path, "ArchiveFilledIcon");

export default ArchiveFilledIcon;
