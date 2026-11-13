import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.887 3.25c1.078 0 1.65 1.274.935 2.08l-7.072 7.954V19a.75.75 0 0 1-.415.671l-4 2a.75.75 0 0 1-1.085-.67v-7.717L2.18 5.33c-.716-.806-.143-2.08.934-2.08z"
  />
);

export const FunnelFilledIcon = createIcon(path, "FunnelFilledIcon");

export default FunnelFilledIcon;
