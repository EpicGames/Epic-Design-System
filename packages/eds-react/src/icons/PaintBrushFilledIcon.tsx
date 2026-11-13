import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M19.75 13.77a2.25 2.25 0 0 1-1.809 2.207l-3.691.737V19.5a2.25 2.25 0 0 1-4.5 0v-2.786l-3.691-.737A2.25 2.25 0 0 1 4.25 13.77v-.521h15.5zM6.25 8a.75.75 0 0 0 1.5 0V2.25h1.5V6a.75.75 0 0 0 1.5 0V2.25h7.75c.69 0 1.25.56 1.25 1.25v8.25H4.25V3.5c0-.69.56-1.25 1.25-1.25h.75z"
  />
);

export const PaintBrushFilledIcon = createIcon(path, "PaintBrushFilledIcon");

export default PaintBrushFilledIcon;
