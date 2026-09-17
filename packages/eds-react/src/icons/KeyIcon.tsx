import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M15.5 2.25a6.25 6.25 0 1 1-1.75 12.25v.5a.75.75 0 0 1-.75.75h-2.25V18a.75.75 0 0 1-.75.75H7.75V21a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-4c0-.199.08-.39.22-.53l6.876-6.877A6.25 6.25 0 0 1 15.5 2.25m0 1.5a4.75 4.75 0 0 0-4.608 5.905.75.75 0 0 1-.199.712L3.75 17.311v2.939h2.5V18a.75.75 0 0 1 .75-.75h2.25V15a.75.75 0 0 1 .75-.75h2.25V14c0-.199.08-.39.22-.53l.41-.411a.75.75 0 0 1 .815-.163A4.75 4.75 0 1 0 15.5 3.75m0 2.75a2 2 0 1 1 0 4 2 2 0 0 1 0-4"
  />
);

export const KeyIcon = createIcon(path, "KeyIcon");

export default KeyIcon;
