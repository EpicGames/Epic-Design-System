import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11 2.25a2.25 2.25 0 0 1 2.25 2.25v2.917A4.75 4.75 0 0 1 16.75 12v7.5a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25V12a4.75 4.75 0 0 1 3.5-4.583V4.5A2.25 2.25 0 0 1 9 2.25zm-3 6.5A3.25 3.25 0 0 0 4.75 12v7.5c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75V12A3.25 3.25 0 0 0 12 8.75zM22 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m-3-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2M9 3.75a.75.75 0 0 0-.75.75v2.75h3.5V4.5a.75.75 0 0 0-.75-.75zM16 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m3 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
  />
);

export const SpraycanIcon = createIcon(path, "SpraycanIcon");

export default SpraycanIcon;
