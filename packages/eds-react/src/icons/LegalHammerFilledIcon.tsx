import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="m11.123 15.244-4.37 5.536a2.516 2.516 0 1 1-3.532-3.532l5.535-4.371zm10.463-5.657a2 2 0 0 1 0 2.828l-4.171 4.172a2 2 0 0 1-.295.242l-.088.054a2 2 0 0 1-2.445-.296l-.557-.557 7-7zm-1.617-1.618-7 7L9.03 11.03l7-7zm-6.97-6.14c.513 0 1.025.195 1.416.586l.555.554-7 7-.555-.554a2 2 0 0 1-.137-2.677l.137-.151 4.172-4.172c.39-.39.902-.586 1.413-.586"
  />
);

export const LegalHammerFilledIcon = createIcon(path, "LegalHammerFilledIcon");

export default LegalHammerFilledIcon;
