import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M21 3.25a.75.75 0 0 1 0 1.5h-3.25V20a.75.75 0 0 1-1.5 0V4.75h-2.5V20a.75.75 0 0 1-1.5 0v-4.25H8.5a6.25 6.25 0 1 1 0-12.5zM8.5 4.75a4.75 4.75 0 0 0 0 9.5h3.75v-9.5z"
  />
);

export const ParagraphIcon = createIcon(path, "ParagraphIcon");

export default ParagraphIcon;
