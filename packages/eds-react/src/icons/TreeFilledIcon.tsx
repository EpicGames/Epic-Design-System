import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M11.725 2.582a.5.5 0 0 1 .629.064l6 6A.5.5 0 0 1 18 9.5h-2.293l4.147 4.147a.5.5 0 0 1-.354.853h-2.293l4.147 4.147A.5.5 0 0 1 21 19.5h-8V21a1 1 0 1 1-2 0v-1.5H3a.5.5 0 0 1-.354-.854L6.793 14.5H4.5a.5.5 0 0 1-.354-.854L8.293 9.5H6a.5.5 0 0 1-.354-.854l6-6z"
  />
);

export const TreeFilledIcon = createIcon(path, "TreeFilledIcon");

export default TreeFilledIcon;
