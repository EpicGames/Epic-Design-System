import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.13 3.25a4.75 4.75 0 0 1 4.702 4.078l1.45 10.153a2.864 2.864 0 0 1-5.141 2.104L15.499 16h-7l-2.64 3.585A2.865 2.865 0 0 1 .716 17.48l1.45-10.152A4.75 4.75 0 0 1 6.869 3.25zM9.4 7.129l-2.53 2.53 2.53 2.53a.75.75 0 1 0 1.06-1.06l-1.47-1.47 1.47-1.47A.75.75 0 0 0 9.4 7.13m4 0a.75.75 0 0 0 0 1.06l1.47 1.47-1.47 1.47a.75.75 0 1 0 1.06 1.06l2.53-2.53-2.53-2.53a.75.75 0 0 0-1.06 0"
  />
);

export const GamepadCodeFilledIcon = createIcon(path, "GamepadCodeFilledIcon");

export default GamepadCodeFilledIcon;
