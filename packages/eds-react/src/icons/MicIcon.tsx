import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 10.25a.75.75 0 0 1 .75.75v1a7.75 7.75 0 0 1-7 7.713v1.537H15a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5h2.25v-1.537a7.75 7.75 0 0 1-7-7.713v-1a.75.75 0 0 1 1.5 0v1a6.25 6.25 0 1 0 12.5 0v-1a.75.75 0 0 1 .75-.75m-7-9A4.75 4.75 0 0 1 16.75 6v6a4.75 4.75 0 1 1-9.5 0V6A4.75 4.75 0 0 1 12 1.25m0 1.5A3.25 3.25 0 0 0 8.75 6v6a3.25 3.25 0 0 0 6.5 0V6A3.25 3.25 0 0 0 12 2.75"
  />
);

export const MicIcon = createIcon(path, "MicIcon");

export default MicIcon;
