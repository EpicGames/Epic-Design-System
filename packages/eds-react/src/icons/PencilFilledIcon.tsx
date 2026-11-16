import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m17 10.06-9.97 9.97a.8.8 0 0 1-.234.16l-3.5 1.5a.75.75 0 0 1-.985-.986l1.5-3.5a.8.8 0 0 1 .159-.234L13.94 7zm.47-6.59a2.164 2.164 0 0 1 3.06 3.06L18.06 9 15 5.94z"
  />
);

export const PencilFilledIcon = createIcon(path, "PencilFilledIcon");

export default PencilFilledIcon;
