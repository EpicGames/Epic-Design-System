import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.47 5.97a.75.75 0 1 1 1.06 1.06L5 18.56.47 14.03a.75.75 0 0 1 1.06-1.06L5 16.44zm7 0a.75.75 0 0 1 1.06 1.06L12 18.56l-2.44-2.439 1.061-1.06L12 16.438z"
  />
);

export const CheckDoubleIcon = createIcon(path, "CheckDoubleIcon");

export default CheckDoubleIcon;
