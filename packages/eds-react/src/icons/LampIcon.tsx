import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.984 2.25c.92 0 1.747.56 2.09 1.414l3.622 9.058A.75.75 0 0 1 20 13.75h-7.25v6.5H16a.75.75 0 0 1 0 1.5H8a.75.75 0 0 1 0-1.5h3.25v-6.5H4a.75.75 0 0 1-.696-1.028l3.623-9.058A2.25 2.25 0 0 1 9.016 2.25zm-5.968 1.5a.75.75 0 0 0-.697.472L5.107 12.25h13.785l-3.211-8.028a.75.75 0 0 0-.697-.472z"
  />
);

export const LampIcon = createIcon(path, "LampIcon");

export default LampIcon;
