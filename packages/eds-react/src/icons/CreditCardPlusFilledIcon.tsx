import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m0 2.5a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75m3.75-2.956a7.25 7.25 0 0 0-10.786 7.956H4.5a2.25 2.25 0 0 1-2.25-2.25V9.75h19.5zM5.5 15a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm14-10.75a2.25 2.25 0 0 1 2.25 2.25v1.75H2.25V6.5A2.25 2.25 0 0 1 4.5 4.25z"
  />
);

export const CreditCardPlusFilledIcon = createIcon(
  path,
  "CreditCardPlusFilledIcon"
);

export default CreditCardPlusFilledIcon;
