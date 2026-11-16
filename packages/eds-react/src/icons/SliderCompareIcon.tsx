import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25a.75.75 0 0 1 .75.75v20a.75.75 0 0 1-1.5 0V2a.75.75 0 0 1 .75-.75m-2.25 4.5H4.5a.75.75 0 0 0-.75.75v11c0 .414.336.75.75.75h5.25v1.5H4.5a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 4.25h5.25zm9.75-1.5a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-5.25v-1.5h5.25a.75.75 0 0 0 .75-.75v-11a.75.75 0 0 0-.75-.75h-5.25v-1.5zM9.75 15l-4-3 4-3zm8.5-3-4 3V9z"
  />
);

export const SliderCompareIcon = createIcon(path, "SliderCompareIcon");

export default SliderCompareIcon;
