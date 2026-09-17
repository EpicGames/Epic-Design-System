import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.47 4.97a.75.75 0 1 1 1.06 1.06L8.5 19.06l-6.03-6.03a.75.75 0 1 1 1.06-1.06l4.97 4.97z"
  />
);

export const CheckIcon = createIcon(path, "CheckIcon");

export default CheckIcon;
