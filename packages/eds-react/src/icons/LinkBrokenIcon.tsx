import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 17.75a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 .75-.75M5.97 10.97a.75.75 0 1 1 1.06 1.06l-1.5 1.5a3.493 3.493 0 0 0 4.94 4.94l1.5-1.5a.75.75 0 1 1 1.06 1.06l-1.5 1.5a4.993 4.993 0 0 1-7.06-7.06zM21 15.25a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5zM12.47 4.47a4.993 4.993 0 1 1 7.06 7.06l-1.5 1.5a.75.75 0 1 1-1.06-1.06l1.5-1.5a3.493 3.493 0 1 0-4.94-4.94l-1.5 1.5a.75.75 0 1 1-1.06-1.06zM5.5 7.25a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1 0-1.5zm2.5-5a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 1-1.5 0V3A.75.75 0 0 1 8 2.25"
  />
);

export const LinkBrokenIcon = createIcon(path, "LinkBrokenIcon");

export default LinkBrokenIcon;
