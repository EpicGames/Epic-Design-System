import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.093 3.256a.75.75 0 0 1 .651.837L17.35 7.25H20a.75.75 0 0 1 0 1.5h-2.838l-.812 6.5H19a.75.75 0 0 1 0 1.5h-2.838l-.418 3.343a.75.75 0 0 1-1.488-.186l.394-3.157H8.162l-.418 3.343a.75.75 0 0 1-1.488-.186l.394-3.157H4a.75.75 0 0 1 0-1.5h2.838l.812-6.5H5a.75.75 0 0 1 0-1.5h2.838l.418-3.343a.75.75 0 0 1 1.488.186L9.35 7.25h6.488l.418-3.343a.75.75 0 0 1 .837-.651M8.35 15.25h6.488l.812-6.5H9.162z"
  />
);

export const HashtagIcon = createIcon(path, "HashtagIcon");

export default HashtagIcon;
