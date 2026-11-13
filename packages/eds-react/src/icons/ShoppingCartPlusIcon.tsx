import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m0 2.5a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75M7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3 2.25c.35 0 .652.24.73.581l.328 1.419H21l.088.005a.75.75 0 0 1 .633.951l-1.67 5.84a7.2 7.2 0 0 0-1.487-.273c.008-.022.02-.043.026-.067l1.416-4.956H4.404l1.27 5.5h9.68a7.3 7.3 0 0 0-2.351 1.5H6.02l.443 1.919a.75.75 0 0 0 .73.581h4.098a7.2 7.2 0 0 0-.43 1.5H7.192A2.25 2.25 0 0 1 5 15.006L2.403 3.75H1a.75.75 0 0 1 0-1.5z"
  />
);

export const ShoppingCartPlusIcon = createIcon(path, "ShoppingCartPlusIcon");

export default ShoppingCartPlusIcon;
