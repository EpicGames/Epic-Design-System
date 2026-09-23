import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a.75.75 0 0 1 0 1.5h-.5v8l5.25 6.774c1.018 1.314.082 3.226-1.58 3.226H4.83c-1.663 0-2.6-1.911-1.581-3.226l4.476-5.774H10.5a.75.75 0 0 0 0-1.5h-2v-1.5h2a.75.75 0 0 0 0-1.5h-2v-1.5h2a.75.75 0 0 0 0-1.5h-2v-1.5H8a.75.75 0 0 1 0-1.5z"
  />
);

export const LabBeakerFilledIcon = createIcon(path, "LabBeakerFilledIcon");

export default LabBeakerFilledIcon;
