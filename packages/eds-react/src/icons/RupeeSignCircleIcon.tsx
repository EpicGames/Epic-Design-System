import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5m3 3.5a.75.75 0 0 1 0 1.5h-1.378c.305.438.513.948.592 1.5H15a.75.75 0 0 1 0 1.5h-.896a3.5 3.5 0 0 1-2.541 2.403l2.898 2.255a.75.75 0 0 1-.922 1.184l-4.5-3.5A.75.75 0 0 1 9.5 12.75h1.25c.74 0 1.384-.403 1.73-1H9.5a.75.75 0 0 1 0-1.5h3.185a2 2 0 0 0-1.935-1.5H9.5a.75.75 0 0 1 0-1.5z"
  />
);

export const RupeeSignCircleIcon = createIcon(path, "RupeeSignCircleIcon");

export default RupeeSignCircleIcon;
