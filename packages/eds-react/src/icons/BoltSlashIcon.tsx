import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m7.791 10.973-2.086 2.278h4.363l1.513 1.512-1.138 4.552 2.721-2.969 1.062 1.062-4.673 5.1a.751.751 0 0 1-1.28-.689l1.767-7.068H4a.751.751 0 0 1-.553-1.257L6.73 9.912zM2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 0 1-1.06 1.061l-18-18a.75.75 0 0 1 0-1.06m11.977-.975a.75.75 0 0 1 1.28.688L13.96 9.251H20a.751.751 0 0 1 .553 1.256L17.27 14.09l-1.062-1.062 2.087-2.276h-4.363l-1.515-1.515 1.139-4.55-2.722 2.967-1.06-1.06z"
  />
);

export const BoltSlashIcon = createIcon(path, "BoltSlashIcon");

export default BoltSlashIcon;
