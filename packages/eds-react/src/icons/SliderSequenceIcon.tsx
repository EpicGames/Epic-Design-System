import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M6.5 15.75a3.25 3.25 0 0 1 3.162 2.5H22a.75.75 0 0 1 0 1.5H9.662a3.25 3.25 0 0 1-6.324 0H2a.75.75 0 0 1 0-1.5h1.338a3.25 3.25 0 0 1 3.162-2.5m0 1.5a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5m2-13a2.25 2.25 0 0 1 2.25 2.25v4a2.25 2.25 0 0 1-2.25 2.25h-4a2.25 2.25 0 0 1-2.25-2.25v-4A2.25 2.25 0 0 1 4.5 4.25zm11 0a2.25 2.25 0 0 1 2.25 2.25v4a2.25 2.25 0 0 1-2.25 2.25h-4a2.25 2.25 0 0 1-2.25-2.25v-4a2.25 2.25 0 0 1 2.25-2.25zm-4 1.5a.75.75 0 0 0-.75.75v4c0 .414.336.75.75.75h4a.75.75 0 0 0 .75-.75v-4a.75.75 0 0 0-.75-.75z"
  />
);

export const SliderSequenceIcon = createIcon(path, "SliderSequenceIcon");

export default SliderSequenceIcon;
