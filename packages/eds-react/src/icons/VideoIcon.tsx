import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.5 4.75A2.25 2.25 0 0 1 15.75 7v1.207l5.878-3.358a.75.75 0 0 1 1.122.651v13a.75.75 0 0 1-1.122.651l-5.878-3.359V17a2.25 2.25 0 0 1-2.25 2.25h-10A2.25 2.25 0 0 1 1.25 17V7A2.25 2.25 0 0 1 3.5 4.75zm-10 1.5a.75.75 0 0 0-.75.75v10c0 .414.336.75.75.75h10a.75.75 0 0 0 .75-.75V7a.75.75 0 0 0-.75-.75zm12.25 3.685v4.13l5.5 3.142V6.792z"
  />
);

export const VideoIcon = createIcon(path, "VideoIcon");

export default VideoIcon;
