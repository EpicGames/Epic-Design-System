import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.106 2.258a.75.75 0 0 1 .48 1.21L16.96 8l3.625 4.531A.75.75 0 0 1 20 13.75H5.75V21a.75.75 0 0 1-1.5 0V4.5A2.25 2.25 0 0 1 6.5 2.25H20zM6.5 3.75a.75.75 0 0 0-.75.75v7.75h12.69l-3.026-3.781a.75.75 0 0 1 0-.938L18.44 3.75z"
  />
);

export const FlagIcon = createIcon(path, "FlagIcon");

export default FlagIcon;
