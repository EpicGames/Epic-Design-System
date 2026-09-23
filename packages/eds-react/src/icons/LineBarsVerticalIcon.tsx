import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M4 15.25a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4a.75.75 0 0 1 .75-.75m4-3a.75.75 0 0 1 .75.75v7a.75.75 0 0 1-1.5 0v-7a.75.75 0 0 1 .75-.75m4-3a.75.75 0 0 1 .75.75v10a.75.75 0 0 1-1.5 0V10a.75.75 0 0 1 .75-.75m4-3a.75.75 0 0 1 .75.75v13a.75.75 0 0 1-1.5 0V7a.75.75 0 0 1 .75-.75m4-3a.75.75 0 0 1 .75.75v16a.75.75 0 0 1-1.5 0V4a.75.75 0 0 1 .75-.75"
  />
);

export const LineBarsVerticalIcon = createIcon(path, "LineBarsVerticalIcon");

export default LineBarsVerticalIcon;
