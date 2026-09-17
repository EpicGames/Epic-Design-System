import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A5.75 5.75 0 0 1 17.75 8v2.265a2.25 2.25 0 0 1 2 2.235v7a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-7a2.25 2.25 0 0 1 2.25-2.25h9.75V8A4.25 4.25 0 0 0 8.6 5.45a.75.75 0 0 1-1.2-.901A5.74 5.74 0 0 1 12 2.25m-5.5 9.5a.75.75 0 0 0-.75.75v7c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75v-7a.75.75 0 0 0-.75-.75z"
  />
);

export const LockOpenIcon = createIcon(path, "LockOpenIcon");

export default LockOpenIcon;
