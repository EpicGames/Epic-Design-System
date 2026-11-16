import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.206 2A7.2 7.2 0 0 0 10.75 18c0 1.372.381 2.656 1.044 3.75H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm8.736 1.22a.75.75 0 0 0-1.06 0L18 16.94l-1.47-1.47a.75.75 0 0 0-1.06 1.06L16.94 18l-1.47 1.47a.75.75 0 1 0 1.06 1.06L18 19.06l1.47 1.47a.75.75 0 0 0 1.06-1.06L19.06 18l1.47-1.47a.75.75 0 0 0 0-1.06M12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserXMarkFilledIcon = createIcon(path, "UserXMarkFilledIcon");

export default UserXMarkFilledIcon;
