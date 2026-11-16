import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25M6.72 18.339a8.25 8.25 0 0 0 11.62-11.62zM12 3.75a8.25 8.25 0 0 0-6.34 13.528L17.277 5.66A8.22 8.22 0 0 0 12 3.75"
  />
);

export const SlashCircleIcon = createIcon(path, "SlashCircleIcon");

export default SlashCircleIcon;
