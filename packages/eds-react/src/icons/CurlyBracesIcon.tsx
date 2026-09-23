import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 4.25a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 0-.75.75v4a.75.75 0 0 1-.22.53l-.97.97.97.97c.14.14.22.331.22.53v4c0 .414.336.75.75.75H6a.75.75 0 0 1 0 1.5h-.5a2.25 2.25 0 0 1-2.25-2.25v-3.69l-1.28-1.28a.75.75 0 0 1 0-1.06l1.28-1.28V6.5A2.25 2.25 0 0 1 5.5 4.25zm12.5 0a2.25 2.25 0 0 1 2.25 2.25v3.69l1.28 1.28a.75.75 0 0 1 0 1.06l-1.28 1.28v3.69a2.25 2.25 0 0 1-2.25 2.25H18a.75.75 0 1 1 0-1.5h.5a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 1 .22-.53l.97-.97-.97-.97a.75.75 0 0 1-.22-.53v-4a.75.75 0 0 0-.75-.75H18a.75.75 0 1 1 0-1.5z"
  />
);

export const CurlyBracesIcon = createIcon(path, "CurlyBracesIcon");

export default CurlyBracesIcon;
