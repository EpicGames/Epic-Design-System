import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M13.5 4.75A2.25 2.25 0 0 1 15.75 7v10a2.25 2.25 0 0 1-2.25 2.25h-10A2.25 2.25 0 0 1 1.25 17V7A2.25 2.25 0 0 1 3.5 4.75zm8.128.099a.75.75 0 0 1 1.122.651v13a.75.75 0 0 1-1.122.651l-4.378-2.503V7.35z"
  />
);

export const VideoFilledIcon = createIcon(path, "VideoFilledIcon");

export default VideoFilledIcon;
