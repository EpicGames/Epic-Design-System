import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14 3.25a4.75 4.75 0 0 1 2.991 8.438A4.75 4.75 0 0 1 15 20.75H4a.75.75 0 0 1 0-1.5h1.25V4.75H4a.75.75 0 0 1 0-1.5zm-7.25 16H15a3.25 3.25 0 0 0 0-6.5H6.75zm0-8H14a3.25 3.25 0 0 0 0-6.5H6.75z"
  />
);

export const BoldIcon = createIcon(path, "BoldIcon");

export default BoldIcon;
