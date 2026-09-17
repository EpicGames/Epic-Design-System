import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.75 21a.75.75 0 0 1-1.5 0v-4.25h1.5zM12 2.25a6.75 6.75 0 0 1 6.707 6.005 4.25 4.25 0 0 1-.207 8.495h-5.75v-4.94l1.72 1.72a.75.75 0 1 0 1.06-1.06L12 8.94l-3.53 3.53a.75.75 0 1 0 1.06 1.06l1.72-1.72v4.94H6a4.75 4.75 0 0 1-.527-9.47A6.75 6.75 0 0 1 12 2.25"
  />
);

export const CloudArrowUpFilledIcon = createIcon(
  path,
  "CloudArrowUpFilledIcon"
);

export default CloudArrowUpFilledIcon;
