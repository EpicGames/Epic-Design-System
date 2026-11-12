import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM8 8H4.75v4H8v4H4.75v2.5c0 .414.336.75.75.75H8V16h4v3.25h4V16h3.25v-4H16V8h3.25V5.5a.75.75 0 0 0-.75-.75H16V8h-4V4.75H8zm8 8h-4v-4h4zm-4-4H8V8h4z"
  />
);

export const Checkerboard4x4Icon = createIcon(path, "Checkerboard4x4Icon");

export default Checkerboard4x4Icon;
