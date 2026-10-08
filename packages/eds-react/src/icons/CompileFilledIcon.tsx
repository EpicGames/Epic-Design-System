import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20 7.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-.75.75H8a.75.75 0 0 1-.75-.75v-4a.75.75 0 0 1 .75-.75h3.25V12a.75.75 0 0 1 .75-.75h3.25V8a.75.75 0 0 1 .75-.75zm-13 2a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75v-3A.75.75 0 0 1 4 9.25zm6-5a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75h-3A.75.75 0 0 1 9.25 8V5a.75.75 0 0 1 .75-.75zm-7-2a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-.75.75H3A.75.75 0 0 1 2.25 6V3A.75.75 0 0 1 3 2.25z"
  />
);

export const CompileFilledIcon = createIcon(path, "CompileFilledIcon");

export default CompileFilledIcon;
