import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9.548 13.25a3.25 3.25 0 0 1 3.153 2.462l1.027 4.106a.75.75 0 0 1-1.455.364l-1.027-4.107a1.75 1.75 0 0 0-1.698-1.325H4.452a1.75 1.75 0 0 0-1.698 1.325l-1.026 4.107a.75.75 0 0 1-1.455-.364l1.026-4.106a3.25 3.25 0 0 1 3.153-2.462zm12.452 4a.75.75 0 1 1 0 1.5h-5.5a.75.75 0 0 1 0-1.5zm0-6a.75.75 0 1 1 0 1.5h-7.5a.75.75 0 0 1 0-1.5zM7 2.75a4.25 4.25 0 1 1 0 8.5 4.25 4.25 0 0 1 0-8.5m0 1.5a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5m15 1a.75.75 0 1 1 0 1.5h-8a.75.75 0 0 1 0-1.5z"
  />
);

export const UserListIcon = createIcon(path, "UserListIcon");

export default UserListIcon;
