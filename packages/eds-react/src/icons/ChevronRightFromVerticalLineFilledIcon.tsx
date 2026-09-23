import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h2.75zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25H9.75V3.25zm-3.97 5.72a.75.75 0 1 0-1.06 1.06L15.44 12l-1.97 1.97a.75.75 0 1 0 1.06 1.06L17.56 12z"
  />
);

export const ChevronRightFromVerticalLineFilledIcon = createIcon(
  path,
  "ChevronRightFromVerticalLineFilledIcon"
);

export default ChevronRightFromVerticalLineFilledIcon;
