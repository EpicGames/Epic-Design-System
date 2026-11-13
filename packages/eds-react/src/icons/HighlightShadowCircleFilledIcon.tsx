import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 2.25c5.385 0 9.75 4.365 9.75 9.75s-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12 6.615 2.25 12 2.25m-.836 15.854a.75.75 0 1 0-1.06 1.06l1.04 1.041q.423.045.856.045.595-.002 1.168-.084a.8.8 0 0 0-.138-.196zm1.018-2.983a.75.75 0 1 0-1.06 1.06l3.604 3.605a8 8 0 0 0 1.449-.672zm1.705-2.295a.75.75 0 1 0-1.06 1.06l4.451 4.453q.579-.482 1.06-1.06zm2.295-1.705a.75.75 0 1 0-1.06 1.06l3.992 3.994a8 8 0 0 0 .672-1.45zm2.982-1.018a.75.75 0 1 0-1.06 1.061l1.866 1.866a.8.8 0 0 0 .196.138 8.3 8.3 0 0 0 .04-2.023zM12 4.75A7.25 7.25 0 0 0 4.75 12a.75.75 0 0 0 1.5 0A5.75 5.75 0 0 1 12 6.25a.75.75 0 0 0 0-1.5"
  />
);

export const HighlightShadowCircleFilledIcon = createIcon(
  path,
  "HighlightShadowCircleFilledIcon"
);

export default HighlightShadowCircleFilledIcon;
