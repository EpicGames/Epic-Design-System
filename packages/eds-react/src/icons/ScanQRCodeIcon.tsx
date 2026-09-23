import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 15.25a.75.75 0 0 1 .75.75v2.5c0 .414.336.75.75.75H8a.75.75 0 0 1 0 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25V16a.75.75 0 0 1 .75-.75m16 0a.75.75 0 0 1 .75.75v2.5a2.25 2.25 0 0 1-2.25 2.25H16a.75.75 0 0 1 0-1.5h2.5a.75.75 0 0 0 .75-.75V16a.75.75 0 0 1 .75-.75m-3-9a.75.75 0 0 1 .75.75v10a.75.75 0 0 1-.75.75H7a.75.75 0 0 1-.75-.75V7A.75.75 0 0 1 7 6.25zm-9.25 10h8.5v-8.5h-8.5zM15 15H9V9h6zM8 3.25a.75.75 0 0 1 0 1.5H5.5a.75.75 0 0 0-.75.75V8a.75.75 0 0 1-1.5 0V5.5A2.25 2.25 0 0 1 5.5 3.25zm10.5 0a2.25 2.25 0 0 1 2.25 2.25V8a.75.75 0 0 1-1.5 0V5.5a.75.75 0 0 0-.75-.75H16a.75.75 0 0 1 0-1.5z"
  />
);

export const ScanQRCodeIcon = createIcon(path, "ScanQRCodeIcon");

export default ScanQRCodeIcon;
