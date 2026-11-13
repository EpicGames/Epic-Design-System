import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.53 17.47a.75.75 0 1 1-1.06 1.06L12 12.06l-6.47 6.47a.75.75 0 1 1-1.06-1.06L12 9.94zm0-7a.75.75 0 1 1-1.06 1.06L12 5.06l-6.47 6.47a.75.75 0 0 1-1.06-1.06L12 2.94z"
  />
);

export const ChevronUpDoubleIcon = createIcon(path, "ChevronUpDoubleIcon");

export default ChevronUpDoubleIcon;
