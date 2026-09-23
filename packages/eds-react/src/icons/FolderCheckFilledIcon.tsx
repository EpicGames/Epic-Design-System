import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m3.23 3.47a.75.75 0 0 0-1.06 0l-2.97 2.97-.97-.97a.75.75 0 1 0-1.06 1.06l2.03 2.03 4.03-4.03a.75.75 0 0 0 0-1.06M8.38 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v3.294a7.25 7.25 0 0 0-10.459 8.956H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25z"
  />
);

export const FolderCheckFilledIcon = createIcon(path, "FolderCheckFilledIcon");

export default FolderCheckFilledIcon;
