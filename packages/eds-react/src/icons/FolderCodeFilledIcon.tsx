import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v10a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zm2.151 8.22a.75.75 0 0 0-1.06 0L6.94 14l2.53 2.53a.75.75 0 1 0 1.06-1.06L9.06 14l1.47-1.47a.75.75 0 0 0 0-1.06m4 0a.75.75 0 1 0-1.06 1.06L14.94 14l-1.47 1.47a.75.75 0 1 0 1.06 1.06L17.06 14z"
  />
);

export const FolderCodeFilledIcon = createIcon(path, "FolderCodeFilledIcon");

export default FolderCodeFilledIcon;
