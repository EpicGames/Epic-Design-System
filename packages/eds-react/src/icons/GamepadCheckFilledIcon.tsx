import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m3.23 3.47a.75.75 0 0 0-1.06 0l-2.97 2.97-.97-.97a.75.75 0 0 0-1.06 1.06l2.03 2.03 4.03-4.03a.75.75 0 0 0 0-1.06m-4.1-12.47a4.75 4.75 0 0 1 4.702 4.078l.718 5.03a7.26 7.26 0 0 0-6.41-1.366 1.25 1.25 0 1 0-2.267 1.047A7.26 7.26 0 0 0 11.033 16H8.498l-2.64 3.585A2.864 2.864 0 0 1 .716 17.48l1.45-10.152A4.75 4.75 0 0 1 6.869 3.25zM8 7.125a.75.75 0 0 0-.75.75V9.25H5.875a.75.75 0 0 0 0 1.5H7.25v1.375a.75.75 0 0 0 1.5 0V10.75h1.375a.75.75 0 0 0 0-1.5H8.75V7.875a.75.75 0 0 0-.75-.75m9.75.125a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5"
  />
);

export const GamepadCheckFilledIcon = createIcon(
  path,
  "GamepadCheckFilledIcon"
);

export default GamepadCheckFilledIcon;
