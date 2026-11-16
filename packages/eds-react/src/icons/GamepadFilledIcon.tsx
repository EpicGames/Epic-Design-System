import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.13 3.25a4.75 4.75 0 0 1 4.702 4.078l1.45 10.153a2.864 2.864 0 0 1-5.141 2.104L15.499 16h-7l-2.64 3.585A2.865 2.865 0 0 1 .716 17.48l1.45-10.152A4.75 4.75 0 0 1 6.869 3.25zM8 7.125a.75.75 0 0 0-.75.75V9.25H5.875a.75.75 0 0 0 0 1.5H7.25v1.375a.75.75 0 0 0 1.5 0V10.75h1.375a.75.75 0 0 0 0-1.5H8.75V7.875a.75.75 0 0 0-.75-.75m7 3.125a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5m2.75-3a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5"
  />
);

export const GamepadFilledIcon = createIcon(path, "GamepadFilledIcon");

export default GamepadFilledIcon;
