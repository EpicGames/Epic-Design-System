import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.75 18A3.75 3.75 0 0 1 16 21.75H8A3.75 3.75 0 0 1 4.25 18v-6.328A5.23 5.23 0 0 0 8 13.25h.25V16a.75.75 0 0 0 1.5 0v-2.75h4.5V16a.75.75 0 0 0 1.5 0v-2.75H16c1.47 0 2.797-.605 3.75-1.578zM13 1.25A2.75 2.75 0 0 1 15.75 4v.25h1.75a2.25 2.25 0 0 1 2.25 2.25V8A3.75 3.75 0 0 1 16 11.75H8A3.75 3.75 0 0 1 4.25 8V6.5A2.25 2.25 0 0 1 6.5 4.25h1.75V4A2.75 2.75 0 0 1 11 1.25zm-2 1.5c-.69 0-1.25.56-1.25 1.25v.25h4.5V4c0-.69-.56-1.25-1.25-1.25z"
  />
);

export const BackpackFilledIcon = createIcon(path, "BackpackFilledIcon");

export default BackpackFilledIcon;
