import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m21.06 18-4.53 4.53a.75.75 0 0 1-.382.205l-2.5.5a.75.75 0 0 1-.883-.883l.5-2.5a.75.75 0 0 1 .205-.382L18 14.94zM12.25 8c0 .966.784 1.75 1.75 1.75h5.75v1.69a2.2 2.2 0 0 0-.67.375l-.172.155-6.308 6.308a2.25 2.25 0 0 0-.577.99l-.039.16-.463 2.322H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zm7.72 4.97a.75.75 0 0 1 1.06 0l2 2a.75.75 0 0 1 0 1.06L22 17.06 18.94 14zM13.75 2.283c.459.077.886.293 1.22.626l4.12 4.121c.333.334.549.761.626 1.22H14a.25.25 0 0 1-.25-.25z"
  />
);

export const FilePenFilledIcon = createIcon(path, "FilePenFilledIcon");

export default FilePenFilledIcon;
