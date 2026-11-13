import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M5.75 14.5a3.75 3.75 0 0 0 3.75 3.75h7.99a2.24 2.24 0 0 1-1.396 1.105L7.4 21.685a2.25 2.25 0 0 1-2.754-1.591L2.316 11.4a2.25 2.25 0 0 1 1.591-2.755L5.75 8.15zM18.5 3.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 9.5 3.25zm-5.97 4.22a.75.75 0 0 0-1.004-.052l-.056.052-2.72 2.72v4.31c0 .414.336.75.75.75h9a.75.75 0 0 0 .75-.75v-.31zM16.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
  />
);

export const ImagesStackedFilledIcon = createIcon(
  path,
  "ImagesStackedFilledIcon"
);

export default ImagesStackedFilledIcon;
