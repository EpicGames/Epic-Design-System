import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.379 3.25a2.25 2.25 0 0 1 1.59.66l2.122 2.12c.422.422.659.994.659 1.591V18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM5.5 4.75a.75.75 0 0 0-.75.75v13c0 .414.336.75.75.75h.75V14c0-.966.784-1.75 1.75-1.75h8c.966 0 1.75.784 1.75 1.75v5.25h.75a.75.75 0 0 0 .75-.75V7.621a.75.75 0 0 0-.22-.53L16.91 4.97a.75.75 0 0 0-.531-.22H15.25V7a1.75 1.75 0 0 1-1.75 1.75h-3A1.75 1.75 0 0 1 8.75 7V4.75zm2.5 9a.25.25 0 0 0-.25.25v5.25h8.5V14a.25.25 0 0 0-.25-.25zM10.25 7c0 .138.112.25.25.25h3a.25.25 0 0 0 .25-.25V4.75h-3.5z"
  />
);

export const FloppyDiskIcon = createIcon(path, "FloppyDiskIcon");

export default FloppyDiskIcon;
