import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M16.379 3.25a2.25 2.25 0 0 1 1.59.66l2.122 2.12c.422.422.659.994.659 1.591V18.5a2.25 2.25 0 0 1-2.25 2.25h-13a2.25 2.25 0 0 1-2.25-2.25v-13A2.25 2.25 0 0 1 5.5 3.25zM7.5 12A1.5 1.5 0 0 0 6 13.5v5.75h12V13.5a1.5 1.5 0 0 0-1.5-1.5zm1-7.25V7.5A1.5 1.5 0 0 0 10 9h4a1.5 1.5 0 0 0 1.5-1.5V4.75z"
  />
);

export const FloppyDiskFilledIcon = createIcon(path, "FloppyDiskFilledIcon");

export default FloppyDiskFilledIcon;
