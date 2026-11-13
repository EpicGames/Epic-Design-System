import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4m0-6.25a8.74 8.74 0 0 1 6.953 3.438.75.75 0 0 1-1.191.91A7.24 7.24 0 0 0 12 11.25a7.24 7.24 0 0 0-5.762 2.849.75.75 0 0 1-1.191-.912A8.74 8.74 0 0 1 12 9.75m0-6.5a15.2 15.2 0 0 1 11.043 4.732.75.75 0 0 1-1.086 1.036A13.7 13.7 0 0 0 12 4.75a13.7 13.7 0 0 0-9.957 4.268.75.75 0 0 1-1.086-1.036A15.2 15.2 0 0 1 12 3.25"
  />
);

export const WifiIcon = createIcon(path, "WifiIcon");

export default WifiIcon;
