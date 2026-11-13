import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25A6.75 6.75 0 0 1 18.75 9v2.64q0 .152.078.283l1.452 2.42c.9 1.5-.18 3.407-1.93 3.407h-2.6V18a3.75 3.75 0 0 1-7.5 0v-.25h-2.6c-1.75 0-2.83-1.908-1.93-3.407l1.452-2.42a.55.55 0 0 0 .078-.283V9A6.75 6.75 0 0 1 12 2.25m-2.25 15.5V18a2.25 2.25 0 0 0 4.5 0v-.25zm2.25-14A5.25 5.25 0 0 0 6.75 9v2.64c0 .371-.1.736-.292 1.054l-1.452 2.42a.75.75 0 0 0 .644 1.136h12.7a.75.75 0 0 0 .644-1.136l-1.452-2.42a2.05 2.05 0 0 1-.292-1.054V9c0-2.9-2.35-5.25-5.25-5.25"
  />
);

export const BellIcon = createIcon(path, "BellIcon");

export default BellIcon;
