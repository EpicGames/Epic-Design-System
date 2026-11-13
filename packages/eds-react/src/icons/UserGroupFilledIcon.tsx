import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 14.25a.75.75 0 0 1 .727.932l-1.25 5a.75.75 0 0 1-.727.568H1a.75.75 0 0 1-.728-.932l.871-3.485a2.75 2.75 0 0 1 2.668-2.083zm10.548-1a3.25 3.25 0 0 1 3.153 2.462l1.026 4.106a.75.75 0 0 1-.727.932H6a.75.75 0 0 1-.728-.932L6.3 15.712a3.25 3.25 0 0 1 3.153-2.462zm5.64 1a2.75 2.75 0 0 1 2.668 2.083l.871 3.485a.75.75 0 0 1-.727.932h-1.75a.75.75 0 0 1-.728-.568l-1.25-5A.75.75 0 0 1 20 14.25zM4 7.25a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5m16 0a2.75 2.75 0 1 1 0 5.5 2.75 2.75 0 0 1 0-5.5m-8-4a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5"
  />
);

export const UserGroupFilledIcon = createIcon(path, "UserGroupFilledIcon");

export default UserGroupFilledIcon;
