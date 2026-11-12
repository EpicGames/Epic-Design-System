import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 12.25a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m12 0a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m-6-10a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5"
  />
);

export const CirclesFilledIcon = createIcon(path, "CirclesFilledIcon");

export default CirclesFilledIcon;
