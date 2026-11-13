import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m9.47 12.65-4.91 4.91a.8.8 0 0 1-.234.16l-3.5 1.5a.751.751 0 0 1-.985-.986l1.5-3.5a.8.8 0 0 1 .159-.235l4.909-4.909zM17 10.06l-1.879 1.88-3.06-3.061 1.879-1.88zm.47-6.59a2.164 2.164 0 0 1 3.06 3.06L18.06 9 15 5.94z"
  />
);

export const PencilSlashFilledIcon = createIcon(path, "PencilSlashFilledIcon");

export default PencilSlashFilledIcon;
