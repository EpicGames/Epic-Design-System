import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.47 12.47a.75.75 0 1 1 1.06 1.06L12 21.06l-7.53-7.53a.75.75 0 1 1 1.06-1.06L12 18.94zm0-7a.75.75 0 1 1 1.06 1.06L12 14.06 4.47 6.53a.75.75 0 1 1 1.06-1.06L12 11.94z"
  />
);

export const ChevronDownDoubleIcon = createIcon(path, "ChevronDownDoubleIcon");

export default ChevronDownDoubleIcon;
