import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M12 1.25c.199 0 .39.08.53.22l3.78 3.78h3.19a2.25 2.25 0 0 1 2.25 2.25v11a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-11A2.25 2.25 0 0 1 4.5 5.25h3.19l3.78-3.78.114-.094A.75.75 0 0 1 12 1.25m-7.19 18h14.38l-1.5-1.5H6.31zm-1.06-1.06 1.5-1.5V9.31l-1.5-1.5zm15-8.88v7.38l1.5 1.5V7.81zm-12 6.94h10.5v-6.5H6.75zm-.44-8h11.38l1.5-1.5H4.81zm3.5-3h4.38L12 3.06z"
  />
);

export const PhotoFrameIcon = createIcon(path, "PhotoFrameIcon");

export default PhotoFrameIcon;
