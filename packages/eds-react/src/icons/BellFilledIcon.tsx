import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.536 19.25a3.75 3.75 0 0 1-7.071 0zM12 2.25A6.75 6.75 0 0 1 18.75 9v2.64q0 .152.078.283l1.452 2.42c.9 1.5-.18 3.407-1.93 3.407H5.65c-1.75 0-2.83-1.908-1.93-3.407l1.452-2.42a.55.55 0 0 0 .078-.283V9A6.75 6.75 0 0 1 12 2.25"
  />
);

export const BellFilledIcon = createIcon(path, "BellFilledIcon");

export default BellFilledIcon;
