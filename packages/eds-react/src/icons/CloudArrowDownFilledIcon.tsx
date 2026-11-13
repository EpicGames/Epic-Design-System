import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m12.75 20.19 1.72-1.72a.75.75 0 1 1 1.06 1.06L12 23.06l-3.53-3.53a.75.75 0 1 1 1.06-1.06l1.72 1.72v-3.44h1.5zM12 2.25a6.75 6.75 0 0 1 6.707 6.005 4.25 4.25 0 0 1-.207 8.495h-5.75V11a.75.75 0 0 0-1.5 0v5.75H6a4.75 4.75 0 0 1-.527-9.47A6.75 6.75 0 0 1 12 2.25"
  />
);

export const CloudArrowDownFilledIcon = createIcon(
  path,
  "CloudArrowDownFilledIcon"
);

export default CloudArrowDownFilledIcon;
