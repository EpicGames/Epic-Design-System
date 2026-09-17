import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.53 13.97a.75.75 0 1 1-1.06 1.06L12 8.56l-6.47 6.47a.75.75 0 1 1-1.06-1.06L12 6.44z"
  />
);

export const ChevronUpIcon = createIcon(path, "ChevronUpIcon");

export default ChevronUpIcon;
