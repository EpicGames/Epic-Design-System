import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v10a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zM3.75 18.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-6.75H3.75zM4.5 4.75a.75.75 0 0 0-.75.75v4.75h16.5V8.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.53-.22L8.91 4.97a.75.75 0 0 0-.531-.22z"
  />
);

export const FolderClosedIcon = createIcon(path, "FolderClosedIcon");

export default FolderClosedIcon;
