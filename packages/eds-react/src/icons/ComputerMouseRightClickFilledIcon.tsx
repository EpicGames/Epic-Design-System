import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.813 14.33c.261 4.57-3.374 8.42-7.952 8.42-4.668 0-8.335-3.995-7.937-8.645l.202-2.355h15.54zM12.75 1.793c1.359.145 2.833.637 3.953 1.08 1.617.64 2.581 2.194 2.676 3.855l.201 3.522h-1.502l-.197-3.437c-.062-1.083-.646-2.022-1.547-2.463l-.183-.082c-1.058-.419-2.307-.825-3.4-.966zm-1.5 8.457H4.254l.31-3.622c.139-1.61 1.095-3.1 2.664-3.727 1.13-.45 2.637-.96 4.022-1.108z"
  />
);

export const ComputerMouseRightClickFilledIcon = createIcon(
  path,
  "ComputerMouseRightClickFilledIcon"
);

export default ComputerMouseRightClickFilledIcon;
