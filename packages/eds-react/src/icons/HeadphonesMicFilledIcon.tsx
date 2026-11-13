import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25a8.75 8.75 0 0 1 8.735 8.264 2.33 2.33 0 0 1 1.028 2.682l-1.07 3.478a2.33 2.33 0 0 1-2.175 1.642l-.174.524a4.75 4.75 0 0 1-3.004 3.004l-1.004.335A1.5 1.5 0 0 1 13 23h-2a1.5 1.5 0 0 1 0-3h2c.505 0 .952.25 1.224.634l.641-.213a3.25 3.25 0 0 0 2.056-2.056l.165-.498a2.33 2.33 0 0 1-.849-2.563l1.07-3.478a2.33 2.33 0 0 1 1.9-1.62 7.25 7.25 0 0 0-14.414 0 2.33 2.33 0 0 1 1.9 1.62l1.07 3.478a2.331 2.331 0 1 1-4.455 1.37l-1.07-3.478a2.33 2.33 0 0 1 1.026-2.682A8.75 8.75 0 0 1 12 2.25"
  />
);

export const HeadphonesMicFilledIcon = createIcon(
  path,
  "HeadphonesMicFilledIcon"
);

export default HeadphonesMicFilledIcon;
