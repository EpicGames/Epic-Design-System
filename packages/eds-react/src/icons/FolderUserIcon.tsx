import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5M18 19c-2 0-3.465 1-3.465 1A4 4 0 0 0 18 22c1.48 0 2.773-.804 3.465-2-.009-.006-1.47-1-3.465-1M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v3.294a7.2 7.2 0 0 0-1.5-.687V8.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.53-.22L8.91 4.97a.75.75 0 0 0-.531-.22H4.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h6.36a7.2 7.2 0 0 0 .431 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zM18 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
  />
);

export const FolderUserIcon = createIcon(path, "FolderUserIcon");

export default FolderUserIcon;
