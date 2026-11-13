import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M23.75 18.5a.75.75 0 0 1-1.28.53l-1.043-1.043-2.72 2.72a1 1 0 0 1-1.414 0L16 19.414l-2.293 2.293a1 1 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0L18 18.586l2.013-2.013-1.043-1.043a.75.75 0 0 1 .53-1.28h4.25zM7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3.129 2.26a.75.75 0 0 1 .601.571l.33 1.419H21a.75.75 0 0 1 .72.956l-1.688 5.912a2.25 2.25 0 0 1-2.164 1.632H6.02l.443 1.919a.75.75 0 0 0 .73.581h8.03l-.99.982-.518.518H7.193a2.25 2.25 0 0 1-2.192-1.744l-.655-2.837-1.616-7-.327-1.419H1a.75.75 0 0 1 0-1.5h2z"
  />
);

export const ShoppingCartTrendUpFilledIcon = createIcon(
  path,
  "ShoppingCartTrendUpFilledIcon"
);

export default ShoppingCartTrendUpFilledIcon;
