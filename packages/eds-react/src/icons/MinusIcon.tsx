import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 11.25a.75.75 0 0 1 0 1.5H4a.75.75 0 0 1 0-1.5z"
  />
);

export const MinusIcon = createIcon(path, "MinusIcon");

export default MinusIcon;
