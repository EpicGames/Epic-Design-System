import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 3.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-2.54l.767 3.068a.75.75 0 1 1-1.454.364l-.858-3.432h-6.83l-.857 3.432a.75.75 0 0 1-1.456-.364l.768-3.068H4.5a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 4.5 3.25zm-15 1.5a.75.75 0 0 0-.75.75v9c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75v-9a.75.75 0 0 0-.75-.75zm3.5 3a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4A.75.75 0 0 1 8 7.75m4-1a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75m4 2a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 .75-.75"
  />
);

export const ScreenDashboardIcon = createIcon(path, "ScreenDashboardIcon");

export default ScreenDashboardIcon;
