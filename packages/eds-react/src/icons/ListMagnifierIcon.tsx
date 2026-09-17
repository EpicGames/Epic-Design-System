import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 10.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 1 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-5.767 8a6.5 6.5 0 0 0 1.079 1.5H3a.75.75 0 0 1 0-1.5zm5.767-6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m-5.121-.5a6.5 6.5 0 0 0-.88 1.5H3a.75.75 0 0 1 0-1.5zm8.871-7a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5z"
  />
);

export const ListMagnifierIcon = createIcon(path, "ListMagnifierIcon");

export default ListMagnifierIcon;
