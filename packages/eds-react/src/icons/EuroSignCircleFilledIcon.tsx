import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m0 4c-2.135 0-3.798 1.626-4.45 3.75H7a.75.75 0 0 0 0 1.5h.269a7 7 0 0 0 0 1H7A.75.75 0 0 0 7 14h.55c.652 2.124 2.315 3.75 4.45 3.75 1.486 0 2.77-.816 3.612-2.01a.75.75 0 0 0-1.224-.865c-.623.882-1.485 1.375-2.388 1.375-1.16 0-2.298-.863-2.87-2.25h3.37a.75.75 0 0 0 0-1.5H8.772a6 6 0 0 1 0-1H12.5a.75.75 0 0 0 0-1.5H9.13c.572-1.388 1.71-2.25 2.87-2.25.903 0 1.765.493 2.388 1.375a.75.75 0 1 0 1.224-.865C14.77 7.066 13.486 6.25 12 6.25"
  />
);

export const EuroSignCircleFilledIcon = createIcon(
  path,
  "EuroSignCircleFilledIcon"
);

export default EuroSignCircleFilledIcon;
