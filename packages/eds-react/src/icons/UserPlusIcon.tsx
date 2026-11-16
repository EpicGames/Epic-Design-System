import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5m-6.206 2q-.425.704-.686 1.5H8.452a1.75 1.75 0 0 0-1.698 1.325l-1.026 4.107a.75.75 0 0 1-1.456-.364L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462zm6.206.5a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75m-6-12.5a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5m0 1.5a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5"
  />
);

export const UserPlusIcon = createIcon(path, "UserPlusIcon");

export default UserPlusIcon;
