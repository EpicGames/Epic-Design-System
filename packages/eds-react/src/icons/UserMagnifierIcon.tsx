import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.25 12.25a5 5 0 0 1 4.17 7.757l2.037 2.036a1 1 0 0 1-1.414 1.414l-2.036-2.036a5 5 0 1 1-2.757-9.17m-5.767 2a6.5 6.5 0 0 0-.557 1.5H8.452a1.75 1.75 0 0 0-1.698 1.325l-1.026 4.107a.75.75 0 0 1-1.456-.364L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm5.767-.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5m0 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5"
  />
);

export const UserMagnifierIcon = createIcon(path, "UserMagnifierIcon");

export default UserMagnifierIcon;
