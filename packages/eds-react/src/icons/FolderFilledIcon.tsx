import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v10a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25z"
  />
);

export const FolderFilledIcon = createIcon(path, "FolderFilledIcon");

export default FolderFilledIcon;
