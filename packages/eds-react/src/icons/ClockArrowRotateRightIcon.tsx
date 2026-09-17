import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25a9.7 9.7 0 0 1 6.343 2.346L19.97 2.97a.75.75 0 0 1 1.28.53v5.25H16a.75.75 0 0 1-.53-1.28l1.808-1.81A8.25 8.25 0 1 0 12 20.25c2.278 0 4.34-.922 5.834-2.416a.75.75 0 1 1 1.06 1.06A9.72 9.72 0 0 1 12 21.75c-5.385 0-9.75-4.365-9.75-9.75S6.615 2.25 12 2.25m0 4a.75.75 0 0 1 .75.75v4.69l3.28 3.28a.75.75 0 0 1-1.06 1.06l-3.72-3.72V7a.75.75 0 0 1 .75-.75"
  />
);

export const ClockArrowRotateRightIcon = createIcon(
  path,
  "ClockArrowRotateRightIcon"
);

export default ClockArrowRotateRightIcon;
