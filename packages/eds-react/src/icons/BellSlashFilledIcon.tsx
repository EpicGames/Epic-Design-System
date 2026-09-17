import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.536 19.25a3.752 3.752 0 0 1-7.071 0zM2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m12.1 15.28H5.65c-1.748 0-2.829-1.908-1.93-3.407l1.453-2.42a.55.55 0 0 0 .078-.284V9q0-.275.022-.545zM12 2.25A6.75 6.75 0 0 1 18.75 9v2.64q.001.152.079.283l1.452 2.42c.523.871.375 1.88-.182 2.573L7.32 4.138A6.73 6.73 0 0 1 12 2.25"
  />
);

export const BellSlashFilledIcon = createIcon(path, "BellSlashFilledIcon");

export default BellSlashFilledIcon;
