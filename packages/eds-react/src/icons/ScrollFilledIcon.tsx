import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21 16.75a.75.75 0 0 1 .75.75V19A2.75 2.75 0 0 1 19 21.75H9.93a3.48 3.48 0 0 0 .82-2.25V17a.25.25 0 0 1 .25-.25zm-4.496-14.5A2.747 2.747 0 0 1 19.25 5v10.25h-8.5a1.5 1.5 0 0 0-1.5 1.5v2.75a2 2 0 0 1-2.554 1.92l-.003-.001A2 2 0 0 1 5.25 19.5V4.75c0-1.111-.66-2.066-1.61-2.5zm-6.504 8a.75.75 0 0 0 0 1.5h3.5a.75.75 0 0 0 0-1.5zm0-3a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zM2.5 3.5c.28 0 .54.094.748.25.304.228.502.59.502 1V7.5h-1.5a1 1 0 0 1-1-1V4.75c0-.69.56-1.25 1.25-1.25"
  />
);

export const ScrollFilledIcon = createIcon(path, "ScrollFilledIcon");

export default ScrollFilledIcon;
