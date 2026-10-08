import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.5 2.25a3.25 3.25 0 0 1 3 2h11a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-14a3.25 3.25 0 0 1-3.25-3.25v-11A3.25 3.25 0 0 1 5.5 2.25M8.75 16.5c0 .645-.188 1.245-.512 1.75H19.5a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75H8.75zM5.5 14.75a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5m0-11A1.75 1.75 0 0 0 3.75 5.5v8.262a3.23 3.23 0 0 1 1.75-.512c.644 0 1.245.188 1.75.512V5.5A1.75 1.75 0 0 0 5.5 3.75"
  />
);

export const WrapperIcon = createIcon(path, "WrapperIcon");

export default WrapperIcon;
