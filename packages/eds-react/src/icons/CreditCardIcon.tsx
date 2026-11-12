import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zM3.75 17.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75V9.75H3.75zM8.5 14a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-4-8.25a.75.75 0 0 0-.75.75v1.75h16.5V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const CreditCardIcon = createIcon(path, "CreditCardIcon");

export default CreditCardIcon;
