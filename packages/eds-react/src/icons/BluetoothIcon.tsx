import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.678 2.322a.75.75 0 0 1 .796.098l5.5 4.5a.75.75 0 0 1 0 1.16L13.184 12l4.79 3.92a.75.75 0 0 1 0 1.16l-5.5 4.5A.75.75 0 0 1 11.25 21v-7.418L6.974 17.08a.75.75 0 1 1-.949-1.16L10.816 12 6.025 8.08a.75.75 0 1 1 .95-1.16l4.275 3.498V3a.75.75 0 0 1 .428-.678m1.072 17.096 3.566-2.918-3.566-2.918zm0-9L16.316 7.5 12.75 4.582z"
  />
);

export const BluetoothIcon = createIcon(path, "BluetoothIcon");

export default BluetoothIcon;
