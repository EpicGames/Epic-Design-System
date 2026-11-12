import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 10.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.893 8q.261.797.687 1.5H3a.75.75 0 0 1 0-1.5zm10.124-4.53a.75.75 0 0 0-1.061 0l-2.97 2.97-.97-.97a.75.75 0 1 0-1.06 1.06l2.03 2.03 4.03-4.03a.75.75 0 0 0 0-1.06m-8.706-2.47a7.3 7.3 0 0 0-1.005 1.5H3a.75.75 0 0 1 0-1.5zm8.475-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const ListCheckIcon = createIcon(path, "ListCheckIcon");

export default ListCheckIcon;
