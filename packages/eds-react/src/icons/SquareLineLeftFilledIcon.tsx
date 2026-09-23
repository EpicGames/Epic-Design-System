import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM8 7.25a.75.75 0 0 0-.75.75v8a.75.75 0 0 0 1.5 0V8A.75.75 0 0 0 8 7.25"
  />
);

export const SquareLineLeftFilledIcon = createIcon(
  path,
  "SquareLineLeftFilledIcon"
);

export default SquareLineLeftFilledIcon;
