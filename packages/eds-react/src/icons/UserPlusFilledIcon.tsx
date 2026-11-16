import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.206 2A7.2 7.2 0 0 0 10.75 18c0 1.372.381 2.656 1.044 3.75H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm6.206.5a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75m-6-12.5a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserPlusFilledIcon = createIcon(path, "UserPlusFilledIcon");

export default UserPlusFilledIcon;
