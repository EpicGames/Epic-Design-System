import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 10.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.893 8q.261.797.687 1.5H3a.75.75 0 0 1 0-1.5zm4.393-3a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zm-2.975-4a7.3 7.3 0 0 0-1.005 1.5H3a.75.75 0 0 1 0-1.5zm8.475-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const ListMinusIcon = createIcon(path, "ListMinusIcon");

export default ListMinusIcon;
