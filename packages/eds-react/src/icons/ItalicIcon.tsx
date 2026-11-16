import React from "react";
import { createIcon } from "../utils/createIcon";

const path = (
  <path
    fillOpacity=".95"
    d="M18 3.25a.75.75 0 0 1 0 1.5h-3.415l-3.625 14.5H14a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1 0-1.5h3.415l3.625-14.5H10a.75.75 0 0 1 0-1.5z"
  />
);

export const ItalicIcon = createIcon(path, "ItalicIcon");

export default ItalicIcon;
