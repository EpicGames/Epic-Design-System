import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 3.25a.75.75 0 0 1 0 1.5H5a1.25 1.25 0 1 0 0 2.5h14.5a2.25 2.25 0 0 1 2.25 2.25v1.75H22a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-.75.75h-.25v1.75a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6A2.75 2.75 0 0 1 5 3.25zM3.75 18.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-1.75H16a2.75 2.75 0 1 1 0-5.5h4.25V9.5a.75.75 0 0 0-.75-.75H5c-.45 0-.875-.111-1.25-.304zM16 12.75a1.25 1.25 0 1 0 0 2.5h5.25v-2.5z"
  />
);

export const WalletIcon = createIcon(path, "WalletIcon");

export default WalletIcon;
