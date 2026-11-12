import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25M12 8a4 4 0 1 0 0 8v4.25a8.25 8.25 0 0 0 0-16.5zm0 0a4 4 0 0 1 0 8z"
  />
);

export const CircleInvertIcon = createIcon(path, "CircleInvertIcon");

export default CircleInvertIcon;
