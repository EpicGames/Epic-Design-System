import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19 19.25a.75.75 0 0 1 0 1.5H5a.75.75 0 0 1 0-1.5zm-7-17a.75.75 0 0 1 .67.415l2.665 5.328 5.33-2.664a.75.75 0 0 1 1.07.818l-2 10a.75.75 0 0 1-.735.603H5a.75.75 0 0 1-.735-.602l-2-10a.75.75 0 0 1 1.07-.819l5.329 2.664 2.665-5.328a.75.75 0 0 1 .67-.415M9.67 9.335a.75.75 0 0 1-1.005.336L4.036 7.356l1.58 7.894h12.769l1.579-7.894-4.63 2.315a.75.75 0 0 1-1.005-.336l-2.33-4.658z"
  />
);

export const CrownIcon = createIcon(path, "CrownIcon");

export default CrownIcon;
