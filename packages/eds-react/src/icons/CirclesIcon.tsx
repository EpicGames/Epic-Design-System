import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 12.25a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m12 0a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m-12 1.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5m12 0a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5m-6-11.5a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m0 1.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5"
  />
);

export const CirclesIcon = createIcon(path, "CirclesIcon");

export default CirclesIcon;
