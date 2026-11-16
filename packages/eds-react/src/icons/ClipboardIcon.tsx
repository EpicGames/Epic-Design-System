import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M14 1.25a2.75 2.75 0 0 1 2.644 2h.856a2.25 2.25 0 0 1 2.25 2.25v14a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-14A2.25 2.25 0 0 1 6.5 3.25h.856a2.75 2.75 0 0 1 2.644-2zm-7.5 3.5a.75.75 0 0 0-.75.75v14c0 .414.336.75.75.75h11a.75.75 0 0 0 .75-.75v-14a.75.75 0 0 0-.75-.75h-.856a2.75 2.75 0 0 1-2.644 2h-4a2.75 2.75 0 0 1-2.644-2zm3.5-2a1.25 1.25 0 1 0 0 2.5h4a1.25 1.25 0 1 0 0-2.5z"
  />
);

export const ClipboardIcon = createIcon(path, "ClipboardIcon");

export default ClipboardIcon;
