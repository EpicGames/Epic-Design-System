import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v13a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zm-13 1.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h13a.75.75 0 0 0 .75-.75v-13a.75.75 0 0 0-.75-.75zm8.97 3.72a.75.75 0 1 1 1.06 1.06L13.06 12l2.47 2.47a.75.75 0 1 1-1.06 1.06L12 13.06l-2.47 2.47a.747.747 0 0 1-1.06 0 .747.747 0 0 1 0-1.06L10.94 12 8.47 9.53a.75.75 0 1 1 1.06-1.06L12 10.94z"
  />
);

export const XMarkSquareIcon = createIcon(path, "XMarkSquareIcon");

export default XMarkSquareIcon;
