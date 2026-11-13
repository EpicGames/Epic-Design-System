import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.548 14.25a3.25 3.25 0 0 1 3.153 2.462l1.026 4.106a.75.75 0 0 1-.727.932H2a.75.75 0 0 1-.728-.932L2.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm7.64 1a2.75 2.75 0 0 1 2.668 2.083l.871 3.485a.75.75 0 0 1-.727.932h-3.75a.75.75 0 0 1-.728-.568l-1.25-5A.75.75 0 0 1 18 15.25zm-1.688-9a3.25 3.25 0 1 1 0 6.5 3.25 3.25 0 0 1 0-6.5m-9.5-4a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UsersFilledIcon = createIcon(path, "UsersFilledIcon");

export default UsersFilledIcon;
