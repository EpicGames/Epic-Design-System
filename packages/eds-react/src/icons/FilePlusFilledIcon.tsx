import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 12.25a5.75 5.75 0 1 1 0 11.5 5.75 5.75 0 0 1 0-11.5M12.25 8c0 .966.784 1.75 1.75 1.75h5.75v1.214a7.25 7.25 0 0 0-7.956 10.786H6.5a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25h5.75zM18 14.75a.75.75 0 0 0-.75.75v1.75H15.5a.75.75 0 0 0 0 1.5h1.75v1.75a.75.75 0 0 0 1.5 0v-1.75h1.75a.75.75 0 0 0 0-1.5h-1.75V15.5a.75.75 0 0 0-.75-.75M13.75 2.283c.459.077.886.293 1.22.626l4.12 4.121c.334.334.55.761.627 1.22H14a.25.25 0 0 1-.25-.25z"
  />
);

export const FilePlusFilledIcon = createIcon(path, "FilePlusFilledIcon");

export default FilePlusFilledIcon;
