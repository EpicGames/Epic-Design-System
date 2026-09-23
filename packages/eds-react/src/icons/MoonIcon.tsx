import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M9.368 2.951a.75.75 0 0 1 .976.976 8.25 8.25 0 0 0 10.728 10.729.75.75 0 0 1 .976.975A9.75 9.75 0 0 1 3.25 12a9.75 9.75 0 0 1 6.118-9.049M8.43 5.134A8.25 8.25 0 0 0 13 20.25a8.24 8.24 0 0 0 6.865-3.682A9.7 9.7 0 0 1 18 16.75 9.75 9.75 0 0 1 8.25 7q.002-.958.18-1.866"
  />
);

export const MoonIcon = createIcon(path, "MoonIcon");

export default MoonIcon;
