import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.548 14.25a3.25 3.25 0 0 1 3.153 2.462l1.026 4.106a.75.75 0 0 1-.727.932H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zM12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserFilledIcon = createIcon(path, "UserFilledIcon");

export default UserFilledIcon;
