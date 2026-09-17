import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25a.75.75 0 0 1 .548.238L12 2l.549-.512v.001l.006.006.016.018.06.066q.081.088.228.252a50 50 0 0 1 3.25 4.044c.889 1.237 1.789 2.634 2.47 4.02.674 1.372 1.171 2.809 1.171 4.105 0 4.414-3.336 7.75-7.75 7.75S4.25 18.414 4.25 14c0-1.296.497-2.733 1.17-4.104.682-1.387 1.582-2.784 2.47-4.021a50 50 0 0 1 3.478-4.296l.06-.066.017-.018.006-.006L12 2l-.548-.512A.75.75 0 0 1 12 1.25"
  />
);

export const DropFilledIcon = createIcon(path, "DropFilledIcon");

export default DropFilledIcon;
