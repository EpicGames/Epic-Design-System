import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 3.25a9.75 9.75 0 0 1 7.268 16.25.75.75 0 0 1-.56.25H5.292a.75.75 0 0 1-.56-.25A9.72 9.72 0 0 1 2.25 13 9.75 9.75 0 0 1 12 3.25M8.53 16.47a.75.75 0 0 0-1.06 0l-1 1a.75.75 0 1 0 1.06 1.06l1-1a.75.75 0 0 0 0-1.06m8 0a.75.75 0 1 0-1.06 1.06l1 1a.75.75 0 1 0 1.06-1.06zM18.5 6.5c-.029.02-6.976 4.855-7.56 5.44a1.5 1.5 0 1 0 2.12 2.12c.585-.584 5.423-7.536 5.44-7.56m-14 5.75a.75.75 0 0 0 0 1.5H6a.75.75 0 0 0 0-1.5zm13.5 0a.75.75 0 0 0 0 1.5h1.5a.75.75 0 0 0 0-1.5zM7.53 7.47a.75.75 0 1 0-1.06 1.06l1 1a.75.75 0 1 0 1.06-1.06zM12 4.75a.75.75 0 0 0-.75.75V7a.75.75 0 0 0 1.5 0V5.5a.75.75 0 0 0-.75-.75"
  />
);

export const SpeedometerFilledIcon = createIcon(path, "SpeedometerFilledIcon");

export default SpeedometerFilledIcon;
