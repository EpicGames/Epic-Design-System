import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.47 1.47a.75.75 0 0 1 1.06 1.06l-1.72 1.72H17A3.75 3.75 0 0 1 20.75 8v9A3.75 3.75 0 0 1 17 20.75H7A3.75 3.75 0 0 1 3.25 17V8A3.75 3.75 0 0 1 7 4.25h1.19L6.47 2.53a.75.75 0 0 1 1.06-1.06l2.78 2.78h3.38zM9 15.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm-8-5.5a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4A.75.75 0 0 1 1 9.75m22 0a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4a.75.75 0 0 1 .75-.75M9 9.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const RobotFilledIcon = createIcon(path, "RobotFilledIcon");

export default RobotFilledIcon;
