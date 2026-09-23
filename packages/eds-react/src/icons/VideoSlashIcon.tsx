import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M2.47 2.47a.75.75 0 0 1 1.06 0l18 18a.75.75 0 1 1-1.06 1.06l-18-18a.75.75 0 0 1 0-1.06m.685 3.867A.75.75 0 0 0 2.75 7v10c0 .414.336.75.75.75h10c.29 0 .537-.166.662-.406l1.08 1.079a2.24 2.24 0 0 1-1.742.827h-10A2.25 2.25 0 0 1 1.25 17V7c0-.702.322-1.33.826-1.742zM13.5 4.75A2.25 2.25 0 0 1 15.75 7v1.207l5.878-3.358a.75.75 0 0 1 1.122.651v13a.75.75 0 0 1-.374.648l-.031.015-3.105-3.103 2.01 1.148V6.792l-5.5 3.143v2.633l-1.5-1.5V7a.75.75 0 0 0-.75-.75H9.432l-1.5-1.5z"
  />
);

export const VideoSlashIcon = createIcon(path, "VideoSlashIcon");

export default VideoSlashIcon;
