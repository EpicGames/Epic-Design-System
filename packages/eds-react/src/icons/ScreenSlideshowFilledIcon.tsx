import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.5 3.25a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-2.54l.767 3.068a.75.75 0 0 1-1.454.364l-.858-3.432h-6.83l-.857 3.432a.75.75 0 0 1-1.456-.364l.768-3.068H4.5a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 4.5 3.25zM6.125 11a.625.625 0 0 0-.625.625v1.25c0 .345.28.625.625.625h1.25c.345 0 .625-.28.625-.625v-1.25A.625.625 0 0 0 7.375 11zm0-4.5a.625.625 0 0 0-.625.625v1.25c0 .345.28.625.625.625h1.25C7.72 9 8 8.72 8 8.375v-1.25a.625.625 0 0 0-.625-.625z"
  />
);

export const ScreenSlideshowFilledIcon = createIcon(
  path,
  "ScreenSlideshowFilledIcon"
);

export default ScreenSlideshowFilledIcon;
