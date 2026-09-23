import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.616 2.25 12 2.25m0 1.5a8.25 8.25 0 1 0 0 16.5 8.25 8.25 0 0 0 0-16.5M12 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2m0-8c.666 0 1.183.58 1.107 1.242l-.55 4.76a.561.561 0 0 1-1.114 0l-.55-4.76A1.115 1.115 0 0 1 12 7"
  />
);

export const ExclamationCircleIcon = createIcon(path, "ExclamationCircleIcon");

export default ExclamationCircleIcon;
