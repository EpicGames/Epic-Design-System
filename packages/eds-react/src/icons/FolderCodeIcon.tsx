import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v10a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zM4.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-10a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.53-.22L8.91 4.97a.75.75 0 0 0-.531-.22zm4.97 6.72a.75.75 0 1 1 1.06 1.06L9.06 14l1.47 1.47a.75.75 0 1 1-1.06 1.06L6.94 14zm4 0a.75.75 0 0 1 1.06 0L17.06 14l-2.53 2.53a.75.75 0 1 1-1.06-1.06L14.94 14l-1.47-1.47a.75.75 0 0 1 0-1.06"
  />
);

export const FolderCodeIcon = createIcon(path, "FolderCodeIcon");

export default FolderCodeIcon;
