import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21.75 17.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V9.75h19.5zM5.5 15a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm14-10.75a2.25 2.25 0 0 1 2.25 2.25v1.75H2.25V6.5A2.25 2.25 0 0 1 4.5 4.25z"
  />
);

export const CreditCardFilledIcon = createIcon(path, "CreditCardFilledIcon");

export default CreditCardFilledIcon;
