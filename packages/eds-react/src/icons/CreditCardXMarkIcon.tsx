import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m2.53 3.22a.75.75 0 0 0-1.06 0L18 16.94l-1.47-1.47a.75.75 0 0 0-1.06 1.06L16.94 18l-1.47 1.47a.75.75 0 0 0 1.06 1.06L18 19.06l1.47 1.47a.75.75 0 0 0 1.06-1.06L19.06 18l1.47-1.47a.75.75 0 0 0 0-1.06M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v5.294a7.2 7.2 0 0 0-1.5-.687V9.75H3.75v7.75c0 .414.336.75.75.75h6.257a7.3 7.3 0 0 0 .207 1.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM8.5 14a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-4-8.25a.75.75 0 0 0-.75.75v1.75h16.5V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const CreditCardXMarkIcon = createIcon(path, "CreditCardXMarkIcon");

export default CreditCardXMarkIcon;
