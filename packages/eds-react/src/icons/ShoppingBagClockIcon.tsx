import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6-11A3.75 3.75 0 0 1 15.75 5v1.25h1.854c1.18 0 2.16.913 2.244 2.09l.192 2.703a7.2 7.2 0 0 0-1.523-.273l-.165-2.324a.75.75 0 0 0-.748-.696H15.75V9a.75.75 0 0 1-1.5 0V7.75h-4.5V9a.75.75 0 0 1-1.5 0V7.75H6.396a.75.75 0 0 0-.748.696l-.785 11a.75.75 0 0 0 .748.804h5.496q.261.797.687 1.5H5.61a2.25 2.25 0 0 1-2.245-2.41l.786-11a2.25 2.25 0 0 1 2.244-2.09H8.25V5A3.75 3.75 0 0 1 12 1.25m6 13.5a.75.75 0 0 0-.75.75v2.81l1.72 1.72a.75.75 0 1 0 1.06-1.06l-1.28-1.28V15.5a.75.75 0 0 0-.75-.75m-6-12A2.25 2.25 0 0 0 9.75 5v1.25h4.5V5A2.25 2.25 0 0 0 12 2.75"
  />
);

export const ShoppingBagClockIcon = createIcon(path, "ShoppingBagClockIcon");

export default ShoppingBagClockIcon;
