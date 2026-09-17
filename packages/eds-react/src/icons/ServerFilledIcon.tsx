import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.229 3.25a3.75 3.75 0 0 1 3.684 3.054l.695 3.677q.09.315.123.65l.006.03a.8.8 0 0 1 .01.185l.003.154c0 1.227-.59 2.316-1.5 3A3.75 3.75 0 0 1 18 20.75H6A3.75 3.75 0 0 1 3.749 14a3.75 3.75 0 0 1-1.496-3.154.8.8 0 0 1 .01-.185l.005-.03q.033-.335.123-.65l.696-3.677A3.75 3.75 0 0 1 6.77 3.25zM6 14.75a2.25 2.25 0 0 0 0 4.5h12a2.25 2.25 0 0 0 0-4.5zM7 16a1 1 0 1 1 0 2 1 1 0 0 1 0-2m11 .25a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5zM6 8.75a2.25 2.25 0 0 0 0 4.5h12a2.25 2.25 0 0 0 0-4.5zM7 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2m11 .25a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5z"
  />
);

export const ServerFilledIcon = createIcon(path, "ServerFilledIcon");

export default ServerFilledIcon;
