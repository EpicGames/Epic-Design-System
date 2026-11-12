import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M20.793 3.707a1 1 0 0 1 1.414 0l.586.586a1 1 0 0 1 0 1.414L7.56 20.94a1.5 1.5 0 0 1-2.12 0l-3.88-3.88a1.5 1.5 0 0 1 0-2.12l.91-.91 3.5 3.5a.75.75 0 0 0 1.06 0l7-7a.75.75 0 0 0 0-1.06l-3.5-3.5.91-.91a1.5 1.5 0 0 1 2.12 0l2.586 2.587a.5.5 0 0 0 .707 0zM12.439 10l-1.19 1.19L9.5 9.44 8.44 10.5l1.75 1.75-1.44 1.44L7 11.94 5.94 13l1.75 1.75-1.19 1.19-2.969-2.97 5.94-5.94z"
  />
);

export const KeytarFilledIcon = createIcon(path, "KeytarFilledIcon");

export default KeytarFilledIcon;
