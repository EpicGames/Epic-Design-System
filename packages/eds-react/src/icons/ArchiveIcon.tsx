import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 3.25a2.25 2.25 0 0 1 2.25 2.25v2c0 .78-.397 1.466-1 1.87v9.13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25V9.37c-.603-.404-1-1.09-1-1.87v-2A2.25 2.25 0 0 1 4.5 3.25zM4.75 18.5c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75V9.75H4.75zM14 12.25a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5zm-9.5-7.5a.75.75 0 0 0-.75.75v2c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 0-.75-.75z"
  />
);

export const ArchiveIcon = createIcon(path, "ArchiveIcon");

export default ArchiveIcon;
