import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9.548 13.25a3.25 3.25 0 0 1 3.153 2.462l1.026 4.106a.75.75 0 0 1-.727.932H1a.75.75 0 0 1-.728-.932L1.3 15.712a3.25 3.25 0 0 1 3.153-2.462zM21.25 16.5a1.5 1.5 0 1 1 0 3h-4a1.5 1.5 0 0 1 0-3zm0-6a1.5 1.5 0 1 1 0 3h-6a1.5 1.5 0 0 1 0-3zM7 2.75a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5M21.25 4.5a1.5 1.5 0 1 1 0 3h-6.5a1.5 1.5 0 0 1 0-3z"
  />
);

export const UserListFilledIcon = createIcon(path, "UserListFilledIcon");

export default UserListFilledIcon;
