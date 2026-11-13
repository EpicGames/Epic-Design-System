import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m9 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3.129 2.26a.75.75 0 0 1 .601.571l.33 1.419H21a.75.75 0 0 1 .72.956l-1.688 5.912a2.25 2.25 0 0 1-2.164 1.632H6.02l.443 1.919a.75.75 0 0 0 .73.581H18a.75.75 0 0 1 0 1.5H7.193a2.25 2.25 0 0 1-2.192-1.744l-.655-2.837-1.616-7-.327-1.419H1a.75.75 0 0 1 0-1.5h2z"
  />
);

export const ShoppingCartFilledIcon = createIcon(
  path,
  "ShoppingCartFilledIcon"
);

export default ShoppingCartFilledIcon;
