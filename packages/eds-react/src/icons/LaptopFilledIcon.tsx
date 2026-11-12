import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 3.25a2.25 2.25 0 0 1 2.25 2.25v10.75h1a.5.5 0 0 1 .5.5V17A3.75 3.75 0 0 1 19 20.75H5A3.75 3.75 0 0 1 1.25 17v-.25a.5.5 0 0 1 .5-.5h1V5.5A2.25 2.25 0 0 1 5 3.25zM5 4.75a.75.75 0 0 0-.75.75v10.75h4.043a.5.5 0 0 1 .353.146l1.208 1.207a.5.5 0 0 0 .353.147h3.586a.5.5 0 0 0 .354-.146l1.207-1.207a.5.5 0 0 1 .353-.147h4.043V5.5a.75.75 0 0 0-.75-.75z"
  />
);

export const LaptopFilledIcon = createIcon(path, "LaptopFilledIcon");

export default LaptopFilledIcon;
