import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      d="M8.379 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v3.294a7.2 7.2 0 0 0-1.5-.687V8.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.53-.22L8.91 4.97a.75.75 0 0 0-.531-.22H4.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h6.36a7.2 7.2 0 0 0 .431 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25z"
    />
    <path
      fillOpacity=".95"
      d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m.03 2.72a.75.75 0 0 0-1.06 0L13.94 18l3.03 3.03a.75.75 0 1 0 1.06-1.06l-1.22-1.22H21a.75.75 0 0 0 0-1.5h-4.19l1.22-1.22a.75.75 0 0 0 0-1.06"
    />
  </>
);

export const FolderArrowLeftIcon = createIcon(path, "FolderArrowLeftIcon");

export default FolderArrowLeftIcon;
