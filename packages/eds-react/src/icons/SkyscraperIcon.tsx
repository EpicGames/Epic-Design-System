import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a.75.75 0 0 1 .75.75v3.536l3.585 1.793A.75.75 0 0 1 20.75 9v11.25H21a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5h.25V9l.008-.105a.75.75 0 0 1 .407-.566L7.25 6.536V3A.75.75 0 0 1 8 2.25zM4.75 9.463V20.25h2.5V8.213zm4 10.787h6.5V3.75h-6.5zm8 0h2.5V9.463l-2.5-1.25zm-3.75-5a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5z"
  />
);

export const SkyscraperIcon = createIcon(path, "SkyscraperIcon");

export default SkyscraperIcon;
