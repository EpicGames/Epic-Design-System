import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m3.23 3.47a.75.75 0 0 0-1.06 0l-2.97 2.97-.97-.97a.75.75 0 0 0-1.06 1.06l2.03 2.03 4.03-4.03a.75.75 0 0 0 0-1.06m.52-3.926a7.25 7.25 0 0 0-10.786 7.956H4.5a2.25 2.25 0 0 1-2.25-2.25V9.75h19.5zM5.5 15a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm14-10.75a2.25 2.25 0 0 1 2.25 2.25v1.75H2.25V6.5A2.25 2.25 0 0 1 4.5 4.25z"
  />
);

export const CreditCardCheckFilledIcon = createIcon(
  path,
  "CreditCardCheckFilledIcon"
);

export default CreditCardCheckFilledIcon;
