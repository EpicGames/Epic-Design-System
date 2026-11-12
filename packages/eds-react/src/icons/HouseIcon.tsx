import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.696 2.314a.75.75 0 0 1 .702.05l7.294 4.56A2.25 2.25 0 0 1 20.75 8.83v9.67a2.25 2.25 0 0 1-2.25 2.25H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V20a.75.75 0 0 1-.75.75H5.5a2.25 2.25 0 0 1-2.25-2.25V8.831c0-.775.4-1.496 1.058-1.907l7.294-4.56zM5.103 8.195a.75.75 0 0 0-.353.636V18.5c0 .414.336.75.75.75h2.75V15.5a2.25 2.25 0 0 1 2.25-2.25h3a2.25 2.25 0 0 1 2.25 2.25v3.75h2.75a.75.75 0 0 0 .75-.75V8.831a.75.75 0 0 0-.352-.636L12 3.884z"
  />
);

export const HouseIcon = createIcon(path, "HouseIcon");

export default HouseIcon;
