import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m20.97 18.03-4.31 4.31a.75.75 0 0 1-.384.205l-3.159.632a.25.25 0 0 1-.294-.294l.632-3.16c.03-.144.1-.279.205-.383l4.309-4.309zm.78-6.34a2.25 2.25 0 0 0-2.67.125l-.172.155-6.308 6.308a2.25 2.25 0 0 0-.577.99l-.039.16-.064.322H4.5a2.25 2.25 0 0 1-2.25-2.25V9.75h19.5zM5.5 15a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h2a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm14.47-1.97a.75.75 0 0 1 1.06 0l1.94 1.94a.75.75 0 0 1 0 1.06l-.94.94-3-3zm-.47-8.78a2.25 2.25 0 0 1 2.25 2.25v1.75H2.25V6.5A2.25 2.25 0 0 1 4.5 4.25z"
  />
);

export const CreditCardPenFilledIcon = createIcon(
  path,
  "CreditCardPenFilledIcon"
);

export default CreditCardPenFilledIcon;
