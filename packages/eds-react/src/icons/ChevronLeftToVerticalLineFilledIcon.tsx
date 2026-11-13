import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25h2.75zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25H9.75V3.25zm-1.97 5.72a.75.75 0 0 0-1.06 0L12.44 12l3.03 3.03a.75.75 0 1 0 1.06-1.06L14.56 12l1.97-1.97a.75.75 0 0 0 0-1.06"
  />
);

export const ChevronLeftToVerticalLineFilledIcon = createIcon(
  path,
  "ChevronLeftToVerticalLineFilledIcon"
);

export default ChevronLeftToVerticalLineFilledIcon;
