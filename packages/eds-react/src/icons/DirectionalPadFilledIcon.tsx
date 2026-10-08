import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.526 13.54a.75.75 0 0 1 1.004.05l2 2c.14.142.22.332.22.531V20a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1-.75-.75v-3.879c0-.199.08-.39.22-.53l2-2zM7.88 9.25c.199 0 .39.08.53.22l2 2a.75.75 0 0 1 0 1.06l-2 2a.75.75 0 0 1-.53.22H4a.75.75 0 0 1-.75-.75v-4A.75.75 0 0 1 4 9.25zm12.12 0a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-.75.75h-3.879a.75.75 0 0 1-.53-.22l-2-2a.75.75 0 0 1 0-1.06l2-2 .114-.094a.75.75 0 0 1 .416-.126zm-6-6a.75.75 0 0 1 .75.75v3.879a.75.75 0 0 1-.22.53l-2 2a.75.75 0 0 1-1.06 0l-2-2a.75.75 0 0 1-.22-.53V4a.75.75 0 0 1 .75-.75z"
  />
);

export const DirectionalPadFilledIcon = createIcon(
  path,
  "DirectionalPadFilledIcon"
);

export default DirectionalPadFilledIcon;
