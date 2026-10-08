import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 3.25a.75.75 0 0 1 .75.75v16a.75.75 0 0 1-1.5 0V4A.75.75 0 0 1 4 3.25m4 0a.75.75 0 0 1 .75.75v16a.75.75 0 0 1-1.5 0V4A.75.75 0 0 1 8 3.25m3.605.112a.75.75 0 0 1 .73-.033l7.724 3.862c.423.212.69.644.691 1.118V18.5a2.25 2.25 0 0 1-2.25 2.25h-5a2.25 2.25 0 0 1-2.25-2.25V4a.75.75 0 0 1 .355-.638M12.75 18.5c0 .414.336.75.75.75h5a.75.75 0 0 0 .75-.75V8.463l-6.5-3.25z"
  />
);

export const LinesSquareStackIcon = createIcon(path, "LinesSquareStackIcon");

export default LinesSquareStackIcon;
