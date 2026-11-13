import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-8.871-9a2.25 2.25 0 0 1 1.59.66l2.342 2.34H19.5a2.25 2.25 0 0 1 2.25 2.25v4.062a6.5 6.5 0 0 0-9.976 8.188H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zm8.87 10.5a3.5 3.5 0 1 0 .001 7 3.5 3.5 0 0 0 0-7"
  />
);

export const FolderMagnifierFilledIcon = createIcon(
  path,
  "FolderMagnifierFilledIcon"
);

export default FolderMagnifierFilledIcon;
