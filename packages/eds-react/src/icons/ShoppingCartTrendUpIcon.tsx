import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M23.75 18.5a.75.75 0 0 1-1.28.53l-1.043-1.043-2.72 2.72a1 1 0 0 1-1.414 0L16 19.414l-2.293 2.293a1 1 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0L18 18.586l2.013-2.013-1.043-1.043a.75.75 0 0 1 .53-1.28h4.25zM7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3 2.25c.35 0 .652.24.73.581l.328 1.419H21l.088.005a.75.75 0 0 1 .633.951l-1.689 5.912a2.25 2.25 0 0 1-2.164 1.632H6.02l.443 1.919a.75.75 0 0 0 .73.581h8.03l-.99.982-.518.518H7.193a2.25 2.25 0 0 1-2.192-1.744L2.403 3.75H1a.75.75 0 0 1 0-1.5zm2.674 9h12.194a.75.75 0 0 0 .722-.544l1.416-4.956H4.404z"
  />
);

export const ShoppingCartTrendUpIcon = createIcon(
  path,
  "ShoppingCartTrendUpIcon"
);

export default ShoppingCartTrendUpIcon;
