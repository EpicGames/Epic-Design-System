import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <>
    <path
      fillOpacity=".95"
      d="M7.5 18a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M3.129 2.26a.75.75 0 0 1 .601.571l.33 1.419H21a.75.75 0 0 1 .72.956l-1.668 5.84a7.25 7.25 0 0 0-7.05 1.704H6.02l.443 1.919a.75.75 0 0 0 .73.581h4.098a7.2 7.2 0 0 0-.43 1.5H7.192A2.25 2.25 0 0 1 5 15.006L2.403 3.75H1a.75.75 0 0 1 0-1.5h2z"
    />
    <path
      fillOpacity=".95"
      fillRule="evenodd"
      d="M18 12.25a5.75 5.75 0 1 0 0 11.5 5.75 5.75 0 0 0 0-11.5m3.23 3.47a.75.75 0 0 1 0 1.06l-4.03 4.03-2.03-2.03a.75.75 0 1 1 1.06-1.06l.97.97 2.97-2.97a.75.75 0 0 1 1.06 0"
      clipRule="evenodd"
    />
  </>
);

export const ShoppingCartCheckFilledIcon = createIcon(
  path,
  "ShoppingCartCheckFilledIcon"
);

export default ShoppingCartCheckFilledIcon;
