import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.25 20.25a1.5 1.5 0 0 1-1.5 1.5h-9.5a1.5 1.5 0 0 1-1.5-1.5v-2.5h12.5zM12 2.25a4.25 4.25 0 0 1 4.229 3.822 3.75 3.75 0 1 1 2.021 7.144v3.034H5.75v-3.034a3.75 3.75 0 1 1 2.02-7.144A4.25 4.25 0 0 1 12 2.25"
  />
);

export const ChefsHatFilledIcon = createIcon(path, "ChefsHatFilledIcon");

export default ChefsHatFilledIcon;
