import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 3.25a.75.75 0 0 1 0 1.5H5a1.25 1.25 0 1 0 0 2.5h14.5a2.25 2.25 0 0 1 2.25 2.25v1.75H16a2.75 2.75 0 1 0 0 5.5h5.75v1.75a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6q0-.04.004-.08A2.75 2.75 0 0 1 5 3.25zm3.75 9.5v2.5H16a1.25 1.25 0 1 1 0-2.5z"
  />
);

export const WalletFilledIcon = createIcon(path, "WalletFilledIcon");

export default WalletFilledIcon;
