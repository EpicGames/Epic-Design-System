import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25a.75.75 0 0 1 .75.75v20a.75.75 0 0 1-1.5 0V2a.75.75 0 0 1 .75-.75m-2.25 18.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25h5.25zm9.75-15.5a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-5.25V4.25zM4.25 12l4 3V9zm11.5 3 4-3-4-3z"
  />
);

export const SliderCompareFilledIcon = createIcon(
  path,
  "SliderCompareFilledIcon"
);

export default SliderCompareFilledIcon;
