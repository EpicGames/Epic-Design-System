import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.47 8.97a.75.75 0 1 1 1.06 1.06L12 17.56l-7.53-7.53a.75.75 0 1 1 1.06-1.06L12 15.44z"
  />
);

export const ChevronDownIcon = createIcon(path, "ChevronDownIcon");

export default ChevronDownIcon;
