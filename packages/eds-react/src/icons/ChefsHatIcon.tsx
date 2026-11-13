import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25a4.75 4.75 0 0 1 4.465 3.128 4.25 4.25 0 0 1 2.285 8.184V19.5a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-5.938a4.25 4.25 0 0 1 2.284-8.184A4.75 4.75 0 0 1 12 2.25M6.75 19.5c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-2.75H6.75zM12 3.75a3.25 3.25 0 0 0-3.209 2.73.75.75 0 0 1-1.073.553 2.75 2.75 0 1 0-1.611 5.189.75.75 0 0 1 .643.743v2.285h10.5v-2.285a.75.75 0 0 1 .644-.743 2.75 2.75 0 1 0-1.612-5.189.75.75 0 0 1-1.073-.553A3.25 3.25 0 0 0 12 3.75"
  />
);

export const ChefsHatIcon = createIcon(path, "ChefsHatIcon");

export default ChefsHatIcon;
