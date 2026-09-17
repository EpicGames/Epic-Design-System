import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6.588 3.25Q6.5 3.611 6.5 4a3.25 3.25 0 0 0 3.25 3.25h4.5a3.25 3.25 0 0 0 3.162-4h.088a2.25 2.25 0 0 1 2.25 2.25v14a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-14A2.25 2.25 0 0 1 6.5 3.25zM9 16.25a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5zm5.25-8a1.75 1.75 0 1 1 0 3.5h-4.5a1.75 1.75 0 1 1 0-3.5z"
  />
);

export const ClipboardLinesFilledIcon = createIcon(
  path,
  "ClipboardLinesFilledIcon"
);

export default ClipboardLinesFilledIcon;
