import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a.75.75 0 0 1 .75.75v2.265a2.25 2.25 0 0 1 1.985 1.985H21a.75.75 0 0 1 0 1.5h-2.25v2.5H21a.75.75 0 0 1 0 1.5h-2.25v2.5H21a.75.75 0 0 1 0 1.5h-2.265a2.25 2.25 0 0 1-1.985 1.984V21a.75.75 0 0 1-1.5 0v-2.25h-2.5V21a.75.75 0 0 1-1.5 0v-2.25h-2.5V21a.75.75 0 0 1-1.5 0v-2.266a2.25 2.25 0 0 1-1.985-1.984H3a.75.75 0 0 1 0-1.5h2.25v-2.5H3a.75.75 0 0 1 0-1.5h2.25v-2.5H3a.75.75 0 0 1 0-1.5h2.265A2.25 2.25 0 0 1 7.25 5.265V3a.75.75 0 0 1 1.5 0v2.25h2.5V3a.75.75 0 0 1 1.5 0v2.25h2.5V3a.75.75 0 0 1 .75-.75m-8.5 4.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75zm6.5 2.5a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1-.75-.75v-4a.75.75 0 0 1 .75-.75z"
  />
);

export const ComputerChipFilledIcon = createIcon(
  path,
  "ComputerChipFilledIcon"
);

export default ComputerChipFilledIcon;
