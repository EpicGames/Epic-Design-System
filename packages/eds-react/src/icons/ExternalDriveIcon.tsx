import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.126 3.25a4.75 4.75 0 0 1 4.723 4.235l.855 7.86q.017.125.027.254l.014.12a1 1 0 0 1 .001.14q.003.07.004.141A4.75 4.75 0 0 1 17 20.75H7A4.75 4.75 0 0 1 2.25 16q0-.07.003-.14a1 1 0 0 1 .002-.141l.013-.12q.01-.129.028-.254l.855-7.86A4.75 4.75 0 0 1 7.874 3.25zM7 12.75a3.25 3.25 0 0 0 0 6.5h10a3.25 3.25 0 0 0 0-6.5zm5 2.5a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5zm5 0a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1 0-1.5zM7.874 4.75a3.25 3.25 0 0 0-3.231 2.898l-.497 4.554A4.73 4.73 0 0 1 7 11.25h10c1.07 0 2.06.354 2.854.952l-.497-4.554a3.25 3.25 0 0 0-3.231-2.898z"
  />
);

export const ExternalDriveIcon = createIcon(path, "ExternalDriveIcon");

export default ExternalDriveIcon;
