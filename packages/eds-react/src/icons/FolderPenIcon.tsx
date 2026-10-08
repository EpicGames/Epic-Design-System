import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m21.06 18-4.53 4.53a.75.75 0 0 1-.382.205l-2.5.5a.75.75 0 0 1-.883-.883l.5-2.5a.75.75 0 0 1 .205-.382L18 14.94zM8.38 3.25a2.25 2.25 0 0 1 1.59.66l2.342 2.34h7.19a2.25 2.25 0 0 1 2.25 2.25v3.19a2.25 2.25 0 0 0-1.5-.364V8.5a.75.75 0 0 0-.75-.75H12a.75.75 0 0 1-.531-.22L8.91 4.97a.75.75 0 0 0-.531-.22H4.5a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h7.528l-.005.018-.038.16-.265 1.322H4.5a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 4.5 3.25zm11.59 9.72a.75.75 0 0 1 1.061 0l2 2a.75.75 0 0 1 0 1.06L22 17.06 18.94 14z"
  />
);

export const FolderPenIcon = createIcon(path, "FolderPenIcon");

export default FolderPenIcon;
