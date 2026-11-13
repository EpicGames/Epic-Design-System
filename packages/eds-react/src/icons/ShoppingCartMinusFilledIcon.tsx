import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5M7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m8-.75a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zM3.129 2.26a.75.75 0 0 1 .601.571l.33 1.419H21a.75.75 0 0 1 .72.956l-1.668 5.84a7.25 7.25 0 0 0-7.05 1.704H6.02l.443 1.919a.75.75 0 0 0 .73.581h4.098a7.2 7.2 0 0 0-.43 1.5H7.192A2.25 2.25 0 0 1 5 15.006l-.655-2.837-1.616-7-.327-1.419H1a.75.75 0 0 1 0-1.5h2z"
  />
);

export const ShoppingCartMinusFilledIcon = createIcon(
  path,
  "ShoppingCartMinusFilledIcon"
);

export default ShoppingCartMinusFilledIcon;
