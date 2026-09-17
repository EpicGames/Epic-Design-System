import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-8.75 16h8.75a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75H9.75zM5.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h2.75V4.75zm7.47 4.22a.75.75 0 0 1 1.06 0L17.06 12l-3.03 3.03a.75.75 0 1 1-1.06-1.06L14.94 12l-1.97-1.97a.75.75 0 0 1 0-1.06"
  />
);

export const ChevronRightFromVerticalLineIcon = createIcon(
  path,
  "ChevronRightFromVerticalLineIcon"
);

export default ChevronRightFromVerticalLineIcon;
