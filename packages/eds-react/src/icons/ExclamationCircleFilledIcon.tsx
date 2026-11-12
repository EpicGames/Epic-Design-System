import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25M12 15a1 1 0 1 0 0 2 1 1 0 0 0 0-2m0-8c-.666 0-1.183.58-1.106 1.242l.548 4.76a.562.562 0 0 0 1.116 0l.548-4.76A1.114 1.114 0 0 0 12 7"
  />
);

export const ExclamationCircleFilledIcon = createIcon(
  path,
  "ExclamationCircleFilledIcon"
);

export default ExclamationCircleFilledIcon;
