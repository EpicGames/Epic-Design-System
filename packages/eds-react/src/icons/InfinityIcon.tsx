import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 6.25a5.75 5.75 0 0 1 0 11.5c-3.2 0-5.646-2.572-6.705-5.495C10.354 9.655 8.323 7.75 6 7.75a4.25 4.25 0 1 0 2.975 7.285.75.75 0 0 1 1.05 1.071A5.75 5.75 0 1 1 6 6.25c3.2 0 5.646 2.572 6.705 5.495.941 2.6 2.972 4.505 5.295 4.505a4.25 4.25 0 1 0-2.975-7.285.75.75 0 0 1-1.05-1.071A5.74 5.74 0 0 1 18 6.25"
  />
);

export const InfinityIcon = createIcon(path, "InfinityIcon");

export default InfinityIcon;
