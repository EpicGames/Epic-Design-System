import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 1.5a8.25 8.25 0 0 0-7.897 5.86l4.262.775a1 1 0 0 1 .791.741l.65 2.596a1 1 0 0 1-.524 1.136l-1.73.866a1 1 0 0 0-.552.894v1.943A8.246 8.246 0 0 0 19.215 16h-.3a1 1 0 0 1-.708-.294l-.414-.414a1 1 0 0 1-.293-.707V12.28a1 1 0 0 0-.758-.97l-2.66-.665a1 1 0 0 1-.728-.728l-.324-1.299a1 1 0 0 1-.03-.242V7.78a1 1 0 0 1 .758-.97l3-.75a1 1 0 0 1 .484 0l.645.16A8.22 8.22 0 0 0 12 3.75"
  />
);

export const EarthFilledIcon = createIcon(path, "EarthFilledIcon");

export default EarthFilledIcon;
