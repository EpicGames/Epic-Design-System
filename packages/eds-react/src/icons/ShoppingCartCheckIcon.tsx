import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      d="M7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3 2.25c.35 0 .652.24.73.581l.328 1.419H21l.088.005a.75.75 0 0 1 .633.951l-1.67 5.84a7.2 7.2 0 0 0-1.487-.273c.008-.022.02-.043.026-.067l1.416-4.956H4.404l1.27 5.5h9.68a7.3 7.3 0 0 0-2.351 1.5H6.02l.443 1.919a.75.75 0 0 0 .73.581h4.098a7.2 7.2 0 0 0-.43 1.5H7.192A2.25 2.25 0 0 1 5 15.006L2.403 3.75H1a.75.75 0 0 1 0-1.5z"
    />
    <path
      fillOpacity=".95"
      fillRule="evenodd"
      d="M18 12.25a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5m3.23 3.47a.75.75 0 0 1 0 1.06l-4.03 4.03-2.03-2.03a.75.75 0 1 1 1.06-1.06l.97.97 2.97-2.97a.75.75 0 0 1 1.06 0"
      clipRule="evenodd"
    />
  </>
);

export const ShoppingCartCheckIcon = createIcon(path, "ShoppingCartCheckIcon");

export default ShoppingCartCheckIcon;
