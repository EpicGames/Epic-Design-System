import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 7.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75H8a.75.75 0 0 1-.75-.75v-4a.75.75 0 0 1 .75-.75h3.25V12a.75.75 0 0 1 .75-.75h3.25V8a.75.75 0 0 1 .75-.75zM16.75 12a.75.75 0 0 1-.75.75h-3.25V16a.75.75 0 0 1-.75.75H8.75v2.5h10.5V8.75h-2.5zM7 9.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-3A.75.75 0 0 1 4 9.25zm-2.25 3h1.5v-1.5h-1.5zm8.25-8a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75h-3A.75.75 0 0 1 9.25 8V5a.75.75 0 0 1 .75-.75zm-2.25 3h1.5v-1.5h-1.5zM6 2.25a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H3A.75.75 0 0 1 2.25 6V3A.75.75 0 0 1 3 2.25zm-2.25 3h1.5v-1.5h-1.5z"
  />
);

export const CompileIcon = createIcon(path, "CompileIcon");

export default CompileIcon;
