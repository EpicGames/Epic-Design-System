import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 14.25a.75.75 0 0 1 .75.75v3.5c0 .414.336.75.75.75H9a.75.75 0 0 1 0 1.5H5.5a2.25 2.25 0 0 1-2.25-2.25V15a.75.75 0 0 1 .75-.75m16 0a.75.75 0 0 1 .75.75v3.5a2.25 2.25 0 0 1-2.25 2.25H15a.75.75 0 0 1 0-1.5h3.5a.75.75 0 0 0 .75-.75V15a.75.75 0 0 1 .75-.75m-11-11a.75.75 0 0 1 0 1.5H5.5a.75.75 0 0 0-.75.75V9a.75.75 0 0 1-1.5 0V5.5A2.25 2.25 0 0 1 5.5 3.25zm9.5 0a2.25 2.25 0 0 1 2.25 2.25V9a.75.75 0 0 1-1.5 0V5.5a.75.75 0 0 0-.75-.75H15a.75.75 0 0 1 0-1.5z"
  />
);

export const ExpandIcon = createIcon(path, "ExpandIcon");

export default ExpandIcon;
