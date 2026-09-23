import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16 2.25a2.748 2.748 0 0 1 .75 5.393v.607H17a.75.75 0 0 1 0 1.5h-.25v.5H17a.75.75 0 0 1 0 1.5h-.25v.5H17a.75.75 0 0 1 0 1.5h-.25V16a5.75 5.75 0 0 1-11.5 0v-4.81l3.28 3.28a.75.75 0 1 1-1.06 1.06l-.72-.72V16a4.25 4.25 0 0 0 8.5 0v-2.25H15a.75.75 0 0 1 0-1.5h.25v-.5H15a.75.75 0 0 1 0-1.5h.25v-.5H15a.75.75 0 0 1 0-1.5h.25v-.607A2.748 2.748 0 0 1 16 2.25m0 1.5a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5"
  />
);

export const HookIcon = createIcon(path, "HookIcon");

export default HookIcon;
