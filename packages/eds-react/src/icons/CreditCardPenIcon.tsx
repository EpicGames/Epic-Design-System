import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m20.97 18.03-4.31 4.31a.75.75 0 0 1-.384.205l-3.159.632a.25.25 0 0 1-.294-.294l.632-3.16c.03-.144.1-.279.205-.383l4.309-4.309zM19.5 4.25a2.25 2.25 0 0 1 2.25 2.25v5.19a2.25 2.25 0 0 0-1.5-.364V9.75H3.75v7.75c0 .414.336.75.75.75h8.128l-.028.028a2.25 2.25 0 0 0-.577.99l-.039.16-.064.322H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25zm.47 8.78a.75.75 0 0 1 1.06 0l1.94 1.94a.75.75 0 0 1 0 1.06l-.94.94-3-3zM8.5 14a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5zm-4-8.25a.75.75 0 0 0-.75.75v1.75h16.5V6.5a.75.75 0 0 0-.75-.75z"
  />
);

export const CreditCardPenIcon = createIcon(path, "CreditCardPenIcon");

export default CreditCardPenIcon;
