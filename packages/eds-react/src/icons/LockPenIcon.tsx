import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m21.06 18-4.53 4.53a.75.75 0 0 1-.382.205l-2.5.5a.75.75 0 0 1-.883-.883l.5-2.5a.75.75 0 0 1 .205-.382L18 14.94zM12 2.25A5.75 5.75 0 0 1 17.75 8v2.265a2.25 2.25 0 0 1 1.78 1.267 2.2 2.2 0 0 0-.45.283l-.17.155-.66.659V12.5a.75.75 0 0 0-.75-.75h-11a.75.75 0 0 0-.75.75v7c0 .414.336.75.75.75h5.321l-.3 1.5H6.5a2.25 2.25 0 0 1-2.25-2.25v-7a2.25 2.25 0 0 1 2-2.235V8A5.75 5.75 0 0 1 12 2.25m7.97 10.72a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06L22 17.06 18.94 14zM12 3.75A4.25 4.25 0 0 0 7.75 8v2.25h8.5V8A4.25 4.25 0 0 0 12 3.75"
  />
);

export const LockPenIcon = createIcon(path, "LockPenIcon");

export default LockPenIcon;
