import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8.25 16.692c0 .305-.062.606-.182.886L6.69 20.796l-.051.099a.75.75 0 0 1-1.327-.1l-1.38-3.217a2.25 2.25 0 0 1-.181-.886V8.75h4.5zM19.5 3.25a1 1 0 0 1 1 1v15.5a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-3h3.3a.75.75 0 0 0 0-1.5h-3.3v-2.5h3.3a.75.75 0 0 0 0-1.5h-3.3v-2.5h3.3a.75.75 0 0 0 0-1.5h-3.3v-3a1 1 0 0 1 1-1zM7 3.25c.69 0 1.25.56 1.25 1.25v2.75h-4.5V4.5l.007-.128A1.25 1.25 0 0 1 5 3.25z"
  />
);

export const PenRulerFilledIcon = createIcon(path, "PenRulerFilledIcon");

export default PenRulerFilledIcon;
