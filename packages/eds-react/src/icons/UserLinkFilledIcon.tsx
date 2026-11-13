import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.97 16.97a.75.75 0 0 1 1.06 1.06l-.5.5a2.079 2.079 0 0 0 2.94 2.94l.5-.5a.75.75 0 0 1 1.06 1.06l-.5.5a3.579 3.579 0 0 1-5.06-5.06zm-1.561-.56a5.08 5.08 0 0 0-1.177 5.34H5a.75.75 0 0 1-.728-.932L5.3 16.712a3.25 3.25 0 0 1 3.153-2.462h6.116zm6.06.06a.75.75 0 0 1 1.061 1.06l-2 2a.75.75 0 0 1-1.06-1.06zm-1-3a3.579 3.579 0 0 1 5.061 5.06l-.5.5a.75.75 0 0 1-1.06-1.06l.5-.5a2.079 2.079 0 0 0-2.94-2.94l-.5.5a.75.75 0 0 1-1.06-1.06zM12 2.25a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5"
  />
);

export const UserLinkFilledIcon = createIcon(path, "UserLinkFilledIcon");

export default UserLinkFilledIcon;
