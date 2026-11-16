import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12.25 8c0 .966.784 1.75 1.75 1.75h5.75v9.75a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zm1.5-5.717c.459.077.886.293 1.22.626l4.12 4.121c.334.334.55.761.627 1.22H14a.25.25 0 0 1-.25-.25z"
  />
);

export const FileFilledIcon = createIcon(path, "FileFilledIcon");

export default FileFilledIcon;
