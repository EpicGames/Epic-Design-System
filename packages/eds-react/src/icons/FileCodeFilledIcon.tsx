import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.25 8c0 .966.784 1.75 1.75 1.75h5.75v9.75a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zm-1.72 4.47a.75.75 0 0 0-1.06 0L6.94 15l2.53 2.53a.75.75 0 1 0 1.06-1.06L9.06 15l1.47-1.47a.75.75 0 0 0 0-1.06m4 0a.75.75 0 1 0-1.06 1.06L14.94 15l-1.47 1.47a.75.75 0 1 0 1.06 1.06L17.06 15zm-.78-10.187c.459.077.886.293 1.22.626l4.12 4.121c.334.334.55.761.627 1.22H14a.25.25 0 0 1-.25-.25z"
  />
);

export const FileCodeFilledIcon = createIcon(path, "FileCodeFilledIcon");

export default FileCodeFilledIcon;
