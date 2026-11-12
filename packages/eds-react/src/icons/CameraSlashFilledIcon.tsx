import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m5.9 9.082q-.12.454-.12.948a3.75 3.75 0 0 0 4.697 3.629l4.621 4.62H4.5a2.25 2.25 0 0 1-2.25-2.25v-11c0-.574.217-1.098.572-1.495zm6.01-8.302a2.25 2.25 0 0 1 1.59.659l1.342 1.34H19.5a2.25 2.25 0 0 1 2.25 2.25v11q-.001.033-.004.065l-5.998-5.998.002-.066A3.75 3.75 0 0 0 12 8.75h-.067L7.56 4.38l.47-.47a2.25 2.25 0 0 1 1.59-.66z"
  />
);

export const CameraSlashFilledIcon = createIcon(path, "CameraSlashFilledIcon");

export default CameraSlashFilledIcon;
