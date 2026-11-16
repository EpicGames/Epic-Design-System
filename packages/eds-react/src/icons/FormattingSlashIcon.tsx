import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m8.712 11.893L9.96 19.25H11a.75.75 0 0 1 0 1.5H7a.75.75 0 0 1 0-1.5h1.415l1.53-6.123zM21 3.25a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0V4.75h-6.665l-1.131 4.522-1.236-1.236.822-3.286H7.932l-1.5-1.5z"
  />
);

export const FormattingSlashIcon = createIcon(path, "FormattingSlashIcon");

export default FormattingSlashIcon;
