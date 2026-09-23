import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.696 2.314a.75.75 0 0 1 .702.05l7.294 4.56A2.25 2.25 0 0 1 20.75 8.83v9.67a2.25 2.25 0 0 1-2.25 2.25H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V20a.75.75 0 0 1-.75.75H5.5a2.25 2.25 0 0 1-2.25-2.25V8.831c0-.775.4-1.496 1.058-1.907l7.294-4.56z"
  />
);

export const HouseFilledIcon = createIcon(path, "HouseFilledIcon");

export default HouseFilledIcon;
