import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.97 10.97a.75.75 0 0 1 1.06 1.06l-1.5 1.5a3.493 3.493 0 0 0 4.94 4.94l1.5-1.5a.75.75 0 0 1 1.06 1.06l-1.5 1.5a4.993 4.993 0 1 1-7.06-7.06zm8-2a.75.75 0 0 1 1.06 1.06l-5 5a.75.75 0 1 1-1.06-1.06zm-1.5-4.5a4.993 4.993 0 0 1 7.06 7.06l-1.5 1.5a.75.75 0 1 1-1.06-1.06l1.5-1.5a3.493 3.493 0 1 0-4.94-4.94l-1.5 1.5a.75.75 0 1 1-1.06-1.06z"
  />
);

export const LinkIcon = createIcon(path, "LinkIcon");

export default LinkIcon;
