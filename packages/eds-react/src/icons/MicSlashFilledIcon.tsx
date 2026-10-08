import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5 10.25a.75.75 0 0 1 .75.75v1a6.25 6.25 0 0 0 8.782 5.714l1.12 1.119a7.7 7.7 0 0 1-2.902.88v1.537H15a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1 0-1.5h2.25v-1.537a7.75 7.75 0 0 1-7-7.713v-1a.75.75 0 0 1 .75-.75M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m10.897 14.079A4.748 4.748 0 0 1 7.25 12v-1.568zM19 10.25a.75.75 0 0 1 .75.75v1a7.7 7.7 0 0 1-.916 3.652l-1.12-1.12c.343-.774.536-1.63.536-2.532v-1a.75.75 0 0 1 .75-.75m-7-9A4.75 4.75 0 0 1 16.75 6v6c0 .475-.071.934-.201 1.367L7.54 4.36A4.75 4.75 0 0 1 12 1.25"
  />
);

export const MicSlashFilledIcon = createIcon(path, "MicSlashFilledIcon");

export default MicSlashFilledIcon;
