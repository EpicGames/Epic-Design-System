import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6 1.25a.75.75 0 0 1 .75.75v3.25h9.75a2.25 2.25 0 0 1 2.25 2.25v9.75H22a.75.75 0 0 1 0 1.5h-3.25V22a.75.75 0 0 1-1.5 0v-3.25H7.5a2.25 2.25 0 0 1-2.25-2.25V6.75H2a.75.75 0 0 1 0-1.5h3.25V2A.75.75 0 0 1 6 1.25m.75 15.25c0 .414.336.75.75.75h9.75V7.5a.75.75 0 0 0-.75-.75H6.75z"
  />
);

export const CropIcon = createIcon(path, "CropIcon");

export default CropIcon;
