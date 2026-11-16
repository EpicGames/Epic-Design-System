import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 2.25a.75.75 0 0 1 0 1.5h-1.25v16.5H20a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5h1.25V3.75H16a.75.75 0 0 1 0-1.5zm-4.25 5.5H3.5a.75.75 0 0 0-.75.75v7c0 .414.336.75.75.75h12.25v1.5H3.5a2.25 2.25 0 0 1-2.25-2.25v-7A2.25 2.25 0 0 1 3.5 6.25h12.25zm4.75-1.5a2.25 2.25 0 0 1 2.25 2.25v7a2.25 2.25 0 0 1-2.25 2.25h-.25v-1.5h.25a.75.75 0 0 0 .75-.75v-7a.75.75 0 0 0-.75-.75h-.25v-1.5zM6 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
  />
);

export const PasswordFieldIcon = createIcon(path, "PasswordFieldIcon");

export default PasswordFieldIcon;
