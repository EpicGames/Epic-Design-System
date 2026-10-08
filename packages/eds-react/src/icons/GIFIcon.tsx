import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 4.25A2.75 2.75 0 0 1 8.75 7v2a.75.75 0 0 1-1.5 0V7a1.25 1.25 0 1 0-2.5 0v10a1.25 1.25 0 1 0 2.5 0v-3.25H7a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75v4a2.75 2.75 0 1 1-5.5 0V7A2.75 2.75 0 0 1 6 4.25m6 0a.75.75 0 0 1 .75.75v14a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .75-.75m8 0a.75.75 0 0 1 0 1.5h-3.25v5.5H19a.75.75 0 0 1 0 1.5h-2.25V19a.75.75 0 0 1-1.5 0V5a.75.75 0 0 1 .75-.75z"
  />
);

export const GIFIcon = createIcon(path, "GIFIcon");

export default GIFIcon;
