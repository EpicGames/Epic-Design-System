import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm-12.219 9a1.75 1.75 0 0 0-1.698 1.325l-.31 1.243A.75.75 0 0 0 6 16.75h5a.75.75 0 0 0 .727-.932l-.31-1.243a1.75 1.75 0 0 0-1.698-1.325zm6.719-1a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5zm-5.5-4.5a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5m5.5 1.5a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5z"
  />
);

export const IDCardFilledIcon = createIcon(path, "IDCardFilledIcon");

export default IDCardFilledIcon;
