import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21.75 17.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V9.75h19.5zM20.227 4.373A2.25 2.25 0 0 1 21.75 6.5v1.75h-3.907zM4.081 8.25H2.25V6.5A2.25 2.25 0 0 1 4.5 4.25h2.042zm6 0H5.843l2.46-4h4.239zm6 0h-4.238l2.46-4h4.239z"
  />
);

export const ClapperFilledIcon = createIcon(path, "ClapperFilledIcon");

export default ClapperFilledIcon;
