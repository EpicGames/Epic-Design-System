import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 2.25a3.75 3.75 0 0 1 .75 7.425V12A6.75 6.75 0 0 1 12 18.75H9.675a3.751 3.751 0 1 1-4.425-4.426V4a.75.75 0 0 1 1.5 0v10.324a3.76 3.76 0 0 1 2.925 2.926H12c2.9 0 5.25-2.35 5.25-5.25V9.675A3.751 3.751 0 0 1 18 2.25M6 15.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m12-12a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5"
  />
);

export const BranchIcon = createIcon(path, "BranchIcon");

export default BranchIcon;
