import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14.5 2.25a2.25 2.25 0 0 1 2.25 2.25v3a2.25 2.25 0 0 1-2.25 2.25h-1.75v2.5h4.75a2.25 2.25 0 0 1 2.25 2.25v1.75H20c.966 0 1.75.784 1.75 1.75v2A1.75 1.75 0 0 1 20 21.75h-2A1.75 1.75 0 0 1 16.25 20v-2c0-.966.784-1.75 1.75-1.75h.25V14.5a.75.75 0 0 0-.75-.75h-4.75v2.5H13c.966 0 1.75.784 1.75 1.75v2A1.75 1.75 0 0 1 13 21.75h-2A1.75 1.75 0 0 1 9.25 20v-2c0-.966.784-1.75 1.75-1.75h.25v-2.5H6.5a.75.75 0 0 0-.75.75v1.75H6c.966 0 1.75.784 1.75 1.75v2A1.75 1.75 0 0 1 6 21.75H4A1.75 1.75 0 0 1 2.25 20v-2c0-.966.784-1.75 1.75-1.75h.25V14.5a2.25 2.25 0 0 1 2.25-2.25h4.75v-2.5H9.5A2.25 2.25 0 0 1 7.25 7.5v-3A2.25 2.25 0 0 1 9.5 2.25z"
  />
);

export const ComputerNetworkFilledIcon = createIcon(
  path,
  "ComputerNetworkFilledIcon"
);

export default ComputerNetworkFilledIcon;
