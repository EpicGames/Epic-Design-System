import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.41 2.53a2.25 2.25 0 0 1 3.182 0l6.878 6.879a2.25 2.25 0 0 1 0 3.182l-3.878 3.878a2.25 2.25 0 0 1-3.182 0l-1.84-1.84-4.741 6.098a3.246 3.246 0 1 1-4.556-4.555l6.096-4.744L7.53 9.591a2.25 2.25 0 0 1 0-3.182zM4.194 17.355a1.747 1.747 0 1 0 2.451 2.451l4.857-6.245-1.064-1.063zM15.061 15l.41.409a.75.75 0 0 0 1.06 0l3.879-3.879a.75.75 0 0 0 0-1.06l-.41-.41zm-5-5 3.94 3.94L18.94 9 15 5.06zm3.47-6.41a.75.75 0 0 0-1.06 0L8.59 7.47a.75.75 0 0 0 0 1.06l.41.41L13.94 4z"
  />
);

export const LegalHammerIcon = createIcon(path, "LegalHammerIcon");

export default LegalHammerIcon;
