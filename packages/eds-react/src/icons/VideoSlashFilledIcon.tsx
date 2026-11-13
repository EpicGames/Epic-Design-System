import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m12.77 15.953a2.24 2.24 0 0 1-1.741.827h-10A2.25 2.25 0 0 1 1.25 17V7c0-.702.322-1.33.826-1.742zm6.387-13.574a.75.75 0 0 1 1.122.651v13a.75.75 0 0 1-.374.649l-.031.014-5.095-5.095V7.35zM13.5 4.75A2.25 2.25 0 0 1 15.75 7v5.568L7.932 4.75z"
  />
);

export const VideoSlashFilledIcon = createIcon(path, "VideoSlashFilledIcon");

export default VideoSlashFilledIcon;
