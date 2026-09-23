import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25A3.75 3.75 0 0 1 15.75 5v1.25h1.854c1.18 0 2.16.912 2.244 2.09l.786 11a2.25 2.25 0 0 1-2.245 2.41H5.61a2.25 2.25 0 0 1-2.245-2.41l.786-11a2.25 2.25 0 0 1 2.244-2.09H8.25V5A3.75 3.75 0 0 1 12 1.25M8.25 8v1.5a.75.75 0 1 0 1.5 0V8zm6 0v1.5a.75.75 0 1 0 1.5 0V8zM12 2.75A2.25 2.25 0 0 0 9.75 5v1.25h4.5V5A2.25 2.25 0 0 0 12 2.75"
  />
);

export const ShoppingBagFilledIcon = createIcon(path, "ShoppingBagFilledIcon");

export default ShoppingBagFilledIcon;
