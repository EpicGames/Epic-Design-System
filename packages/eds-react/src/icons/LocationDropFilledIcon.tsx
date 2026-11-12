import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A7.75 7.75 0 0 1 19.75 10c0 3.277-1.9 6.203-3.686 8.244a24.7 24.7 0 0 1-3.303 3.122 14 14 0 0 1-.3.226l-.018.013-.005.003-.002.001v.001L12 21l.435.61a.75.75 0 0 1-.87 0L12 21l-.437.61-.002-.002-.004-.003-.019-.013a9 9 0 0 1-.299-.226 24.7 24.7 0 0 1-3.304-3.122C6.15 16.203 4.25 13.277 4.25 10A7.75 7.75 0 0 1 12 2.25m0 4.375a3.375 3.375 0 1 0 0 6.75 3.375 3.375 0 0 0 0-6.75"
  />
);

export const LocationDropFilledIcon = createIcon(
  path,
  "LocationDropFilledIcon"
);

export default LocationDropFilledIcon;
