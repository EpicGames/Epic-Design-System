import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5M18 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2M12 2.25A5.75 5.75 0 0 1 17.75 8v2.265a2.24 2.24 0 0 1 1.242.554 7.2 7.2 0 0 0-4.665.93H6.5a.75.75 0 0 0-.75.751v7c0 .414.336.75.75.75h4.607q.261.797.687 1.5H6.5a2.25 2.25 0 0 1-2.25-2.25v-7a2.25 2.25 0 0 1 2-2.235V8A5.75 5.75 0 0 1 12 2.25m6 12a2.25 2.25 0 0 0-2.25 2.25.75.75 0 0 0 1.496.077l.008-.154a.75.75 0 1 1 .823.823l-.154.008a.75.75 0 0 0-.67.669L17.25 18v.5a.75.75 0 0 0 1.488.123A2.248 2.248 0 0 0 18 14.25m-6-10.5A4.25 4.25 0 0 0 7.75 8v2.25h8.5V8A4.25 4.25 0 0 0 12 3.75"
  />
);

export const LockQuestionIcon = createIcon(path, "LockQuestionIcon");

export default LockQuestionIcon;
