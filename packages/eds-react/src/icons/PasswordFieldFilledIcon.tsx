import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 2.25a.75.75 0 0 1 0 1.5h-1.25v16.5H20a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5h1.25V3.75H16a.75.75 0 0 1 0-1.5zm-4.25 15.5H3.5a2.25 2.25 0 0 1-2.25-2.25v-7A2.25 2.25 0 0 1 3.5 6.25h12.25zm4.75-11.5a2.25 2.25 0 0 1 2.25 2.25v7a2.25 2.25 0 0 1-2.25 2.25h-.25V6.25zM6 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
  />
);

export const PasswordFieldFilledIcon = createIcon(
  path,
  "PasswordFieldFilledIcon"
);

export default PasswordFieldFilledIcon;
