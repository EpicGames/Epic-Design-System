import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M17.5 2.25a2.25 2.25 0 0 1 2.25 2.25v15a2.25 2.25 0 0 1-2.25 2.25h-11a2.25 2.25 0 0 1-2.25-2.25v-15A2.25 2.25 0 0 1 6.5 2.25zM12 18.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2M6.5 3.75a.75.75 0 0 0-.75.75v12.75h12.5V4.5a.75.75 0 0 0-.75-.75z"
  />
);

export const TabletFilledIcon = createIcon(path, "TabletFilledIcon");

export default TabletFilledIcon;
