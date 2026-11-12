import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m9.066 12.248-4.784 6.061a2.516 2.516 0 1 1-3.532-3.532l6.06-4.786zm10.049-5.132a2 2 0 0 1 0 2.828l-2.995 2.994-1.97-1.97 4.41-4.408zM19.969 7.97l-4.41 4.408-3.939-3.94 4.41-4.408zm-8.384-5.556a2 2 0 0 1 2.829 0l.555.556-4.409 4.409-1.97-1.97z"
  />
);

export const LegalHammerSlashFilledIcon = createIcon(
  path,
  "LegalHammerSlashFilledIcon"
);

export default LegalHammerSlashFilledIcon;
