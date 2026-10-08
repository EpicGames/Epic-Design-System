import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.126 3.25a4.75 4.75 0 0 1 4.723 4.235l.483 4.434.372 3.426q.017.125.027.253l.014.12a1 1 0 0 1 .001.141q.003.07.004.141A4.75 4.75 0 0 1 17 20.75H7A4.75 4.75 0 0 1 2.25 16q0-.07.003-.14a1 1 0 0 1 .002-.141l.013-.121q.01-.128.028-.253l.372-3.426.483-4.434A4.75 4.75 0 0 1 7.874 3.25zM7 12.75a3.25 3.25 0 0 0-3.222 2.817l-.015.152A3.25 3.25 0 0 0 7 19.25h10a3.25 3.25 0 0 0 3.237-3.531l-.016-.152A3.25 3.25 0 0 0 17 12.75zm5 2.5a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5zm5 0a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1 0-1.5z"
  />
);

export const ExternalDriveFilledIcon = createIcon(
  path,
  "ExternalDriveFilledIcon"
);

export default ExternalDriveFilledIcon;
