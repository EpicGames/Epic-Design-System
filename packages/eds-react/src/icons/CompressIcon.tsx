import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M7.5 14.25a2.25 2.25 0 0 1 2.25 2.25V20a.75.75 0 0 1-1.5 0v-3.5a.75.75 0 0 0-.75-.75H4a.75.75 0 0 1 0-1.5zm12.5 0a.75.75 0 0 1 0 1.5h-3.5a.75.75 0 0 0-.75.75V20a.75.75 0 0 1-1.5 0v-3.5a2.25 2.25 0 0 1 2.25-2.25zm-11-11a.75.75 0 0 1 .75.75v3.5A2.25 2.25 0 0 1 7.5 9.75H4a.75.75 0 0 1 0-1.5h3.5a.75.75 0 0 0 .75-.75V4A.75.75 0 0 1 9 3.25m6 0a.75.75 0 0 1 .75.75v3.5c0 .414.336.75.75.75H20a.75.75 0 0 1 0 1.5h-3.5a2.25 2.25 0 0 1-2.25-2.25V4a.75.75 0 0 1 .75-.75"
  />
);

export const CompressIcon = createIcon(path, "CompressIcon");

export default CompressIcon;
