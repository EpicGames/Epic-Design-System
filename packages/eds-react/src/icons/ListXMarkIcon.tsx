import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 10.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.893 8q.261.797.687 1.5H3a.75.75 0 0 1 0-1.5zm9.423-4.78a.75.75 0 0 0-1.06 0L18 14.94l-1.47-1.47a.75.75 0 0 0-1.06 1.06L16.94 16l-1.47 1.47a.75.75 0 0 0 1.06 1.06L18 17.06l1.47 1.47a.75.75 0 0 0 1.06-1.06L19.06 16l1.47-1.47a.75.75 0 0 0 0-1.06m-8.005-2.22a7.3 7.3 0 0 0-1.005 1.5H3a.75.75 0 0 1 0-1.5zm8.475-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const ListXMarkIcon = createIcon(path, "ListXMarkIcon");

export default ListXMarkIcon;
