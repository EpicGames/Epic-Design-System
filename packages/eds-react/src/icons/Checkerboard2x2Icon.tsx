import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18.5 3.25a2.25 2.25 0 0 1 2.25 2.25V18A2.75 2.75 0 0 1 18 20.75H5.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM12 12H4.75v6.5c0 .414.336.75.75.75H12zh7.25V5.5a.75.75 0 0 0-.75-.75H12z"
  />
);

export const Checkerboard2x2Icon = createIcon(path, "Checkerboard2x2Icon");

export default Checkerboard2x2Icon;
