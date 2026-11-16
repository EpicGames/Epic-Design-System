import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.206 2A7.2 7.2 0 0 0 10.75 18c0 1.372.381 2.656 1.044 3.75H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm9.436 1.47a.75.75 0 0 0-1.06 0l-2.97 2.97-.97-.97a.75.75 0 0 0-1.06 1.06l2.03 2.03 4.03-4.03a.75.75 0 0 0 0-1.06M12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserCheckFilledIcon = createIcon(path, "UserCheckFilledIcon");

export default UserCheckFilledIcon;
