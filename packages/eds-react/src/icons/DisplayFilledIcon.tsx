import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 3.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-3.75v2.5H17a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5h1.25v-2.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 4.5 3.25zm-15 1.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75z"
  />
);

export const DisplayFilledIcon = createIcon(path, "DisplayFilledIcon");

export default DisplayFilledIcon;
