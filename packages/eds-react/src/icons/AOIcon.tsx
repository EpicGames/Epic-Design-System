import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M8 4.25A2.75 2.75 0 0 1 10.75 7v12a.75.75 0 0 1-1.5 0v-5.25h-2.5V19a.75.75 0 0 1-1.5 0V7A2.75 2.75 0 0 1 8 4.25m8 0A2.75 2.75 0 0 1 18.75 7v10a2.75 2.75 0 1 1-5.5 0V7A2.75 2.75 0 0 1 16 4.25m0 1.5c-.69 0-1.25.56-1.25 1.25v10a1.25 1.25 0 1 0 2.5 0V7c0-.69-.56-1.25-1.25-1.25m-8 0c-.69 0-1.25.56-1.25 1.25v5.25h2.5V7c0-.69-.56-1.25-1.25-1.25"
  />
);

export const AOIcon = createIcon(path, "AOIcon");

export default AOIcon;
